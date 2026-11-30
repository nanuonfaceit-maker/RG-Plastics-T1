import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const BROWSER_CANDIDATES = [
  process.env.E2E_BROWSER_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const KEY_DEFS = {
  Tab: { key: 'Tab', code: 'Tab', keyCode: 9 },
  Enter: { key: 'Enter', code: 'Enter', keyCode: 13, text: '\r' },
  Space: { key: ' ', code: 'Space', keyCode: 32, text: ' ' },
  ' ': { key: ' ', code: 'Space', keyCode: 32, text: ' ' },
  Escape: { key: 'Escape', code: 'Escape', keyCode: 27 },
  ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37 },
  ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 },
  ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
  ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 },
};

export function findBrowserExecutable() {
  for (const candidate of BROWSER_CANDIDATES) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `No Chromium/Edge/Chrome executable found. Checked: ${BROWSER_CANDIDATES.join(', ')}. Set E2E_BROWSER_PATH to override.`
  );
}

function getTempRoot() {
  const root = process.env.E2E_TMP_DIR || os.tmpdir();
  fs.mkdirSync(root, { recursive: true });
  return root;
}

function removeDirWithRetry(dirPath) {
  if (!dirPath || !fs.existsSync(dirPath)) return;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      fs.rmSync(dirPath, { recursive: true, force: true });
      return;
    } catch {
      // Brief synchronous wait for Windows file handle release after process exit
      const until = Date.now() + 80;
      while (Date.now() < until) { /* spin */ }
    }
  }
}

function killProcessTree(child) {
  if (!child || child.exitCode !== null) return;
  try {
    child.kill('SIGKILL');
  } catch {
    /* ignore */
  }
  if (process.platform === 'win32' && child.pid) {
    try {
      spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
    } catch {
      /* ignore */
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function launchCdpBrowser({
  executablePath = findBrowserExecutable(),
  headless = true,
  windowSize = '1440,900',
  launchTimeoutMs = 15000,
} = {}) {
  const tmpRoot = getTempRoot();
  const userDataDir = fs.mkdtempSync(path.join(tmpRoot, 'mikael-cdp-profile-'));
  const defaultDownloadDir = fs.mkdtempSync(path.join(tmpRoot, 'mikael-cdp-dl-'));

  const args = [
    headless ? '--headless=new' : '',
    '--remote-debugging-port=0',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--disable-background-networking',
    '--disable-extensions',
    '--disable-sync',
    '--metrics-recording-only',
    '--mute-audio',
    `--window-size=${windowSize}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ].filter(Boolean);

  const child = spawn(executablePath, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });

  const cleanupSync = () => {
    killProcessTree(child);
    removeDirWithRetry(userDataDir);
    removeDirWithRetry(defaultDownloadDir);
  };
  process.once('exit', cleanupSync);

  let wsUrl = '';
  let stderrBuffer = '';

  try {
    wsUrl = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Timed out waiting for DevTools WebSocket URL.\nStderr:\n${stderrBuffer}`));
      }, launchTimeoutMs);

      const onData = (chunk) => {
        stderrBuffer += chunk.toString();
        const match = stderrBuffer.match(/DevTools listening on (ws:\/\/[^\s\r\n]+)/);
        if (match) {
          clearTimeout(timer);
          child.stderr.off('data', onData);
          resolve(match[1]);
        }
      };

      child.stderr.on('data', onData);
      child.once('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
      child.once('exit', (code) => {
        if (!wsUrl) {
          clearTimeout(timer);
          reject(new Error(`Browser exited early with code ${code}.\nStderr:\n${stderrBuffer}`));
        }
      });
    });
  } catch (err) {
    cleanupSync();
    process.off('exit', cleanupSync);
    throw err;
  }

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timed out opening CDP WebSocket')), 10000);
    ws.addEventListener('open', () => {
      clearTimeout(timer);
      resolve();
    });
    ws.addEventListener('error', (err) => {
      clearTimeout(timer);
      reject(new Error(`CDP WebSocket error: ${err?.message || 'connection failed'}`));
    });
  });

  let nextMsgId = 0;
  const pending = new Map();
  const listeners = new Map(); // eventKey -> Set<fn>

  const emitEvent = (method, params, sessionId) => {
    const set = listeners.get(method);
    if (set) {
      for (const fn of set) {
        try { fn(params, sessionId); } catch { /* ignore listener error */ }
      }
    }
  };

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(typeof event.data === 'string' ? event.data : event.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const entry = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) {
        entry.reject(new Error(`CDP ${entry.method} error: ${JSON.stringify(msg.error)}`));
      } else {
        entry.resolve(msg.result);
      }
    } else if (msg.method) {
      emitEvent(msg.method, msg.params || {}, msg.sessionId);
    }
  });

  const send = (method, params = {}, sessionId = undefined) => {
    if (ws.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`Cannot send CDP ${method}: WebSocket not open`));
    }
    const id = ++nextMsgId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject, method });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      ws.send(JSON.stringify(payload));
    });
  };

  const onEvent = (method, handler) => {
    if (!listeners.has(method)) listeners.set(method, new Set());
    listeners.get(method).add(handler);
    return () => listeners.get(method)?.delete(handler);
  };

  let currentDownloadDir = defaultDownloadDir;
  await send('Browser.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: currentDownloadDir,
    eventsEnabled: true,
  });

  let closed = false;

  const browser = {
    executablePath,
    userDataDir,
    defaultDownloadDir,
    send,

    async setDownloadDir(dir) {
      fs.mkdirSync(dir, { recursive: true });
      currentDownloadDir = dir;
      await send('Browser.setDownloadBehavior', {
        behavior: 'allow',
        downloadPath: dir,
        eventsEnabled: true,
      });
    },

    async newPage({ width = 1440, height = 900, mobile = width < 600 } = {}) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });

      const pSend = (method, params = {}) => send(method, params, sessionId);

      await pSend('Page.enable');
      await pSend('Runtime.enable');
      await pSend('Log.enable');
      await pSend('Network.enable');
      await pSend('DOM.enable');

      let blockedUrlPatterns = [];
      let inflightRequests = 0;
      const inflightIds = new Set();

      const consoleErrors = [];
      const pageErrors = [];
      const logErrors = [];
      const httpResponses = [];
      const networkFailures = [];
      const downloadWillBeginMap = new Map();
      const completedDownloads = [];
      const downloadWaiters = [];

      const offConsole = onEvent('Runtime.consoleAPICalled', (params, sid) => {
        if (sid !== sessionId) return;
        if (params.type === 'error') {
          const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
          consoleErrors.push(text);
        }
      });

      const offException = onEvent('Runtime.exceptionThrown', (params, sid) => {
        if (sid !== sessionId) return;
        const details = params.exceptionDetails || {};
        const text =
          details.exception?.description ||
          details.text ||
          'Uncaught runtime exception';
        pageErrors.push(text);
      });

      const offLog = onEvent('Log.entryAdded', (params, sid) => {
        if (sid !== sessionId) return;
        const entry = params.entry || {};
        if (entry.level === 'error') {
          // Ignore network noise solely caused by intentional blockUrlPatterns
          const isIntentionallyBlocked =
            blockedUrlPatterns.length > 0 &&
            typeof entry.url === 'string' &&
            blockedUrlPatterns.some((p) => {
              const bare = p.replace(/\*/g, '');
              return bare && entry.url.includes(bare);
            });
          if (!isIntentionallyBlocked) {
            logErrors.push(`${entry.source || 'log'}: ${entry.text || ''}${entry.url ? ` (${entry.url})` : ''}`);
          }
        }
      });

      const offReqStart = onEvent('Network.requestWillBeSent', (params, sid) => {
        if (sid !== sessionId) return;
        inflightIds.add(params.requestId);
        inflightRequests = inflightIds.size;
      });

      const offReqFinish = onEvent('Network.loadingFinished', (params, sid) => {
        if (sid !== sessionId) return;
        inflightIds.delete(params.requestId);
        inflightRequests = inflightIds.size;
      });

      const offResp = onEvent('Network.responseReceived', (params, sid) => {
        if (sid !== sessionId) return;
        httpResponses.push({
          url: params.response?.url || '',
          status: params.response?.status ?? 0,
          mimeType: params.response?.mimeType || '',
          type: params.type || '',
        });
      });

      const offFail = onEvent('Network.loadingFailed', (params, sid) => {
        if (sid !== sessionId) return;
        inflightIds.delete(params.requestId);
        inflightRequests = inflightIds.size;
        networkFailures.push({
          requestId: params.requestId,
          type: params.type || '',
          errorText: params.errorText || 'loadingFailed',
          blockedReason: params.blockedReason || '',
          canceled: Boolean(params.canceled),
        });
      });

      const offDlBegin = onEvent('Browser.downloadWillBegin', (params) => {
        downloadWillBeginMap.set(params.guid, params);
      });

      const offDlProg = onEvent('Browser.downloadProgress', (params) => {
        if (params.state === 'completed') {
          const meta = downloadWillBeginMap.get(params.guid) || {};
          const filename = meta.suggestedFilename || path.basename(params.filePath || '');
          const filePath = params.filePath || path.join(currentDownloadDir, filename);
          const item = { guid: params.guid, filename, filePath, totalBytes: params.totalBytes };
          completedDownloads.push(item);
          while (downloadWaiters.length) {
            const w = downloadWaiters.shift();
            w(item);
          }
        }
      });

      const page = {
        targetId,
        sessionId,
        consoleErrors,
        pageErrors,
        logErrors,
        httpResponses,
        networkFailures,

        async setViewport(w, h, opts = {}) {
          const isMobile = opts.mobile ?? w < 600;
          await pSend('Emulation.setScrollbarsHidden', { hidden: Boolean(isMobile) }).catch(() => {});
          await pSend('Emulation.setDeviceMetricsOverride', {
            width: w,
            height: h,
            deviceScaleFactor: opts.deviceScaleFactor ?? 1,
            // Avoid Chrome 158 headless=new multi-tab +8px shrink-to-fit viewport drift when mobile=true
            mobile: false,
          });
        },

        async emulateReducedMotion(enabled) {
          await pSend('Emulation.setEmulatedMedia', {
            features: [
              {
                name: 'prefers-reduced-motion',
                value: enabled ? 'reduce' : 'no-preference',
              },
            ],
          });
        },

        async blockUrlPatterns(patterns) {
          blockedUrlPatterns = [...patterns];
          await pSend('Network.setBlockedURLs', { urls: blockedUrlPatterns });
        },

        async setDownloadDir(dir) {
          await browser.setDownloadDir(dir);
        },

        clearDiagnostics() {
          consoleErrors.length = 0;
          pageErrors.length = 0;
          logErrors.length = 0;
          httpResponses.length = 0;
          networkFailures.length = 0;
        },

        getDiagnostics(baseUrl) {
          const origin = baseUrl ? new URL(baseUrl).origin : '';
          const sameOriginHttpErrors = origin
            ? httpResponses.filter((r) => r.url.startsWith(origin) && r.status >= 400)
            : httpResponses.filter((r) => r.status >= 400);
          return {
            consoleErrors: [...consoleErrors],
            pageErrors: [...pageErrors],
            logErrors: [...logErrors],
            sameOriginHttpErrors,
            httpResponses: [...httpResponses],
            networkFailures: [...networkFailures],
          };
        },

        async evaluate(fnOrExpr, ...args) {
          const expression =
            typeof fnOrExpr === 'function'
              ? `(${fnOrExpr.toString()})(...${JSON.stringify(args)})`
              : fnOrExpr;
          const res = await pSend('Runtime.evaluate', {
            expression,
            awaitPromise: true,
            returnByValue: true,
          });
          if (res.exceptionDetails) {
            const msg =
              res.exceptionDetails.exception?.description ||
              res.exceptionDetails.text ||
              'Evaluation failed';
            throw new Error(`Page evaluate exception: ${msg}`);
          }
          return res.result?.value;
        },

        async waitFor(fn, { timeoutMs = 10000, intervalMs = 50, args = [], label = 'condition' } = {}) {
          const deadline = Date.now() + timeoutMs;
          let lastError = null;
          while (Date.now() < deadline) {
            try {
              const val = await page.evaluate(fn, ...args);
              if (val) return val;
              lastError = null;
            } catch (err) {
              lastError = err;
            }
            await sleep(intervalMs);
          }
          throw new Error(
            `Timed out after ${timeoutMs}ms waiting for ${label}${lastError ? ` (last error: ${lastError.message})` : ''}`
          );
        },

        async waitForNetworkIdle({ idleMs = 200, timeoutMs = 10000 } = {}) {
          const deadline = Date.now() + timeoutMs;
          let quietSince = inflightRequests === 0 ? Date.now() : 0;
          while (Date.now() < deadline) {
            if (inflightRequests === 0) {
              if (!quietSince) quietSince = Date.now();
              if (Date.now() - quietSince >= idleMs) return;
            } else {
              quietSince = 0;
            }
            await sleep(40);
          }
        },

        async goto(url, { timeoutMs = 20000, waitForRoot = true } = {}) {
          inflightIds.clear();
          inflightRequests = 0;
          let loaded = false;
          const offLoad = onEvent('Page.loadEventFired', (_p, sid) => {
            if (sid === sessionId) loaded = true;
          });
          const offSameDoc = onEvent('Page.navigatedWithinDocument', (_p, sid) => {
            if (sid === sessionId) loaded = true;
          });
          try {
            const navRes = await pSend('Page.navigate', { url });
            if (navRes?.errorText) {
              throw new Error(`Navigation failed for ${url}: ${navRes.errorText}`);
            }
            // Same-document hash navigation has no loaderId and fires navigatedWithinDocument (or completes synchronously)
            if (!navRes?.loaderId) {
              loaded = true;
            }
            const deadline = Date.now() + timeoutMs;
            while (!loaded && Date.now() < deadline) {
              await sleep(30);
            }
            if (!loaded) {
              throw new Error(`Timed out waiting for loadEventFired on ${url}`);
            }
            await page.waitForNetworkIdle({ idleMs: 180, timeoutMs: 6000 });
            if (waitForRoot) {
              await page.waitFor(
                () => {
                  const root = document.getElementById('root');
                  return Boolean(root && root.innerHTML.trim().length > 0);
                },
                { timeoutMs: 8000, label: `#root mount at ${url}` }
              );
            }
            await sleep(80);
          } finally {
            offLoad();
            offSameDoc();
          }
        },

        async reload({ timeoutMs = 20000 } = {}) {
          let loaded = false;
          const offLoad = onEvent('Page.loadEventFired', (_p, sid) => {
            if (sid === sessionId) loaded = true;
          });
          try {
            await pSend('Page.reload', { ignoreCache: true });
            const deadline = Date.now() + timeoutMs;
            while (!loaded && Date.now() < deadline) {
              await sleep(30);
            }
            if (!loaded) {
              throw new Error('Timed out waiting for loadEventFired on reload');
            }
            await page.waitForNetworkIdle({ idleMs: 180, timeoutMs: 6000 });
            await page.waitFor(
              () => Boolean(document.getElementById('root')?.innerHTML.trim()),
              { timeoutMs: 8000, label: '#root mount after reload' }
            );
            await sleep(80);
          } finally {
            offLoad();
          }
        },

        async pressKey(key) {
          const def = KEY_DEFS[key] || { key, code: key, keyCode: 0 };
          await pSend('Input.dispatchKeyEvent', {
            type: def.text ? 'keyDown' : 'rawKeyDown',
            key: def.key,
            code: def.code,
            windowsVirtualKeyCode: def.keyCode,
            nativeVirtualKeyCode: def.keyCode,
            text: def.text,
            unmodifiedText: def.text,
          });
          if (def.text) {
            await pSend('Input.dispatchKeyEvent', {
              type: 'char',
              text: def.text,
              unmodifiedText: def.text,
            });
          }
          await pSend('Input.dispatchKeyEvent', {
            type: 'keyUp',
            key: def.key,
            code: def.code,
            windowsVirtualKeyCode: def.keyCode,
            nativeVirtualKeyCode: def.keyCode,
          });
          await sleep(60);
        },

        async clickAt(x, y) {
          await pSend('Input.dispatchMouseEvent', {
            type: 'mouseMoved',
            x,
            y,
            button: 'none',
          });
          await pSend('Input.dispatchMouseEvent', {
            type: 'mousePressed',
            x,
            y,
            button: 'left',
            clickCount: 1,
          });
          await pSend('Input.dispatchMouseEvent', {
            type: 'mouseReleased',
            x,
            y,
            button: 'left',
            clickCount: 1,
          });
          await sleep(80);
        },

        async installClipboardSpy({ reject = false } = {}) {
          const source = `
            (() => {
              window.__E2E_CLIPBOARD_CALLS__ = window.__E2E_CLIPBOARD_CALLS__ || [];
              window.__E2E_CLIPBOARD_REJECT__ = ${JSON.stringify(Boolean(reject))};
              const spyWriteText = async (text) => {
                window.__E2E_CLIPBOARD_CALLS__.push(String(text));
                if (window.__E2E_CLIPBOARD_REJECT__) {
                  throw new DOMException('Clipboard permission denied', 'NotAllowedError');
                }
              };
              try {
                if (!navigator.clipboard) {
                  Object.defineProperty(navigator, 'clipboard', {
                    configurable: true,
                    value: { writeText: spyWriteText, readText: async () => window.__E2E_CLIPBOARD_CALLS__.at(-1) || '' }
                  });
                } else {
                  Object.defineProperty(navigator.clipboard, 'writeText', {
                    configurable: true,
                    value: spyWriteText
                  });
                }
              } catch {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText = spyWriteText;
                }
              }
            })();
          `;
          await pSend('Page.addScriptToEvaluateOnNewDocument', { source });
          await page.evaluate(source);
        },

        async getClipboardCalls() {
          return (await page.evaluate(() => window.__E2E_CLIPBOARD_CALLS__ || [])) || [];
        },

        async waitForDownload(triggerFn, { timeoutMs = 10000 } = {}) {
          const beforeCount = completedDownloads.length;
          const waiterPromise = new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
              reject(new Error(`Timed out after ${timeoutMs}ms waiting for browser download`));
            }, timeoutMs);
            downloadWaiters.push((item) => {
              clearTimeout(timer);
              resolve(item);
            });
          });

          await triggerFn();

          if (completedDownloads.length > beforeCount) {
            const item = completedDownloads[completedDownloads.length - 1];
            const buffer = fs.readFileSync(item.filePath);
            return { ...item, buffer, text: buffer.toString('utf8') };
          }
          const item = await waiterPromise;
          // Wait briefly if filesystem flush lags event by a few ms
          for (let i = 0; i < 20 && !fs.existsSync(item.filePath); i++) {
            await sleep(25);
          }
          const buffer = fs.readFileSync(item.filePath);
          return { ...item, buffer, text: buffer.toString('utf8') };
        },

        async close() {
          offConsole();
          offException();
          offLog();
          offReqStart();
          offReqFinish();
          offResp();
          offFail();
          offDlBegin();
          offDlProg();
          try {
            await send('Target.closeTarget', { targetId });
          } catch {
            /* ignore */
          }
        },
      };

      await page.setViewport(width, height, { mobile });
      return page;
    },

    async close() {
      if (closed) return;
      closed = true;
      try {
        if (ws.readyState === WebSocket.OPEN) {
          await Promise.race([send('Browser.close'), sleep(1200)]);
        }
      } catch {
        /* ignore */
      }
      try { ws.close(); } catch { /* ignore */ }
      await sleep(150);
      cleanupSync();
      process.off('exit', cleanupSync);
    },
  };

  return browser;
}

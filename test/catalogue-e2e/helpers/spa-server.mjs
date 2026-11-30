import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { REPO_ROOT } from './clinic-ground-truth.mjs';

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
});

let buildPromise = null;

export function runNpmCommand(args, { cwd = REPO_ROOT } = {}) {
  return new Promise((resolve) => {
    const command = process.platform === 'win32'
      ? `npm.cmd ${args.join(' ')}`
      : `npm ${args.join(' ')}`;

    const child = spawn(command, {
      cwd,
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: process.env,
    });

    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => { stdout += d.toString(); });
    child.stderr.on('data', (d) => { stderr += d.toString(); });
    child.on('error', (err) => {
      resolve({ code: 1, stdout, stderr: `${stderr}\n${err.message}` });
    });
    child.on('close', (code) => {
      resolve({ code: code ?? 1, stdout, stderr });
    });
  });
}

export async function ensureBuiltDist({ force = false } = {}) {
  const distIndex = path.join(REPO_ROOT, 'dist', 'index.html');
  if (!force && process.env.E2E_SKIP_BUILD === '1' && fs.existsSync(distIndex)) {
    return path.join(REPO_ROOT, 'dist');
  }

  if (!buildPromise || force) {
    buildPromise = (async () => {
      const result = await runNpmCommand(['run', 'build']);
      if (result.code !== 0) {
        throw new Error(`npm run build failed (code ${result.code}):\n${result.stdout}\n${result.stderr}`);
      }
      if (!fs.existsSync(distIndex)) {
        throw new Error(`Expected dist/index.html after build, not found at ${distIndex}`);
      }
      return path.join(REPO_ROOT, 'dist');
    })();
  }
  return buildPromise;
}

export async function startSpaServer({ rootDir = path.join(REPO_ROOT, 'dist') } = {}) {
  const resolvedRoot = path.resolve(rootDir);
  if (!fs.existsSync(path.join(resolvedRoot, 'index.html'))) {
    throw new Error(`SPA server root missing index.html: ${resolvedRoot}`);
  }

  const sockets = new Set();

  const server = http.createServer((req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(reqUrl.pathname);
      if (pathname === '/') pathname = '/index.html';

      // Prevent path traversal
      const normalizedRel = path.posix.normalize(pathname).replace(/^\/+/, '');
      const candidatePath = path.resolve(resolvedRoot, normalizedRel);
      if (!candidatePath.startsWith(resolvedRoot)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }

      const ext = path.extname(candidatePath).toLowerCase();
      const isAssetPath =
        Boolean(ext) ||
        pathname.startsWith('/assets/') ||
        pathname.startsWith('/clinic/');

      if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': mime,
          'Cache-Control': 'no-store',
        });
        fs.createReadStream(candidatePath).pipe(res);
        return;
      }

      // Missing static asset must 404 rather than silently returning index.html
      if (isAssetPath && pathname !== '/index.html') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Asset not found: ${pathname}`);
        return;
      }

      // SPA fallback for client routes (/catalogue, /design-catalogue, /other, etc.)
      const indexHtmlPath = path.join(resolvedRoot, 'index.html');
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(indexHtmlPath).pipe(res);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(err instanceof Error ? err.message : String(err));
    }
  });

  server.on('connection', (socket) => {
    sockets.add(socket);
    socket.on('close', () => sockets.delete(socket));
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 0;
  const baseUrl = `http://127.0.0.1:${port}`;

  return {
    server,
    port,
    baseUrl,
    async close() {
      for (const s of sockets) {
        try { s.destroy(); } catch { /* ignore */ }
      }
      await new Promise((resolve) => {
        server.close(() => resolve());
      });
    },
  };
}

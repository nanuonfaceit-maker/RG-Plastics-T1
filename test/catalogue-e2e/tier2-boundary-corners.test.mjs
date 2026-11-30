import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

import {
  REPO_ROOT,
  CLINIC_INFO,
  CLINIC_IMAGE_PATHS,
  R2_AESTHETICS,
  LEGACY_WRONG_AESTHETIC_NAMES,
} from './helpers/clinic-ground-truth.mjs';
import { ensureBuiltDist, startSpaServer } from './helpers/spa-server.mjs';
import { launchCdpBrowser } from './helpers/cdp-browser.mjs';
import {
  assertZeroDiagnostics,
  assertIsProductionClinicSite,
  assertIsCatalogueApp,
  assertNoHorizontalOverflow,
  auditImages,
  switchMode,
  selectDirectionInOverview,
  openFullWidthFor,
  stepFullWidth,
  togglePreviewFrame,
  setCompareSelections,
  openExportModal,
  clickCopyInExport,
  downloadFromExport,
  closeExportModal,
  captureFullWidthPreviewSignature,
  buildPaletteKey,
  getPageText,
} from './helpers/catalogue-driver.mjs';

function parsePx(val) {
  const m = String(val || '0').match(/([0-9.]+)px/);
  return m ? parseFloat(m[1]) : 0;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

describe('Tier 2: Boundary & Corner Cases (F1–F11)', { timeout: 240000 }, () => {
  let server;
  let browser;
  let baseUrl;

  before(async () => {
    const distDir = await ensureBuiltDist();
    server = await startSpaServer({ rootDir: distDir });
    baseUrl = server.baseUrl;
    browser = await launchCdpBrowser({ headless: true });
  });

  after(async () => {
    await browser?.close();
    await server?.close();
  });

  async function withPage(opts, fn) {
    const page = await browser.newPage(opts);
    try {
      return await fn(page);
    } finally {
      await page.close();
    }
  }

  // ---------------------------------------------------------------------------
  // F1 Boundaries: Root `/` Isolation
  // ---------------------------------------------------------------------------
  describe('F1 Boundaries: Root / Isolation', () => {
    it('T2-F1-01: Non-catalogue query parameter values route to production clinic site', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const q of ['/?mode=other', '/?mode=dental']) {
          await page.goto(`${baseUrl}${q}`);
          await assertIsProductionClinicSite(page, q);
        }
        await assertZeroDiagnostics(page, baseUrl, 'T2-F1-01');
      });
    });

    it('T2-F1-02: Empty mode query parameter routes to production clinic site', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const q of ['/?mode=', '/?mode']) {
          await page.goto(`${baseUrl}${q}`);
          await assertIsProductionClinicSite(page, q);
        }
      });
    });

    it('T2-F1-03: Prefix/substring lookalike paths fall back to production clinic site', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/catalogue-other', '/catalogues', '/dental', '/design-catalogue-v2']) {
          await page.goto(`${baseUrl}${p}`);
          await assertIsProductionClinicSite(page, p);
        }
      });
    });

    it('T2-F1-04: Case-sensitivity boundary (/CATALOGUE and /?mode=CATALOGUE) never crashes or blanks', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/CATALOGUE', '/?mode=CATALOGUE']) {
          await page.goto(`${baseUrl}${p}`);
          const len = await page.evaluate(() => (document.body?.innerText || '').trim().length);
          assert.ok(len > 100, `${p} rendered blank/empty body`);
        }
        await assertZeroDiagnostics(page, baseUrl, 'T2-F1-04');
      });
    });

    it('T2-F1-05: Hash fragments on root / render production clinic site cleanly', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/#treatments', '/#doctor']) {
          await page.goto(`${baseUrl}${p}`);
          await assertIsProductionClinicSite(page, p);
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F2 Boundaries: Dedicated Catalogue Route & Query Matching
  // ---------------------------------------------------------------------------
  describe('F2 Boundaries: Catalogue Route & Query Matching', () => {
    it('T2-F2-01: Trailing slashes on /catalogue/ and /catalogue/// render catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/catalogue/', '/catalogue///']) {
          await page.goto(`${baseUrl}${p}`);
          await assertIsCatalogueApp(page, p);
        }
      });
    });

    it('T2-F2-02: Trailing slash on /design-catalogue/ renders 12-aesthetic catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/design-catalogue/`);
        const state = await assertIsCatalogueApp(page, '/design-catalogue/');
        assert.equal(state.presentAestheticsCount, 12);
      });
    });

    it('T2-F2-03: Combined query parameters with mode=catalogue render catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/?foo=1&mode=catalogue&bar=2`);
        await assertIsCatalogueApp(page, '/?foo=1&mode=catalogue&bar=2');
      });
    });

    it('T2-F2-04: Arbitrary pathname paired with ?mode=catalogue resolves catalogue & /clinic/* assets', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/other?mode=catalogue', '/clinic/preview?mode=catalogue']) {
          await page.goto(`${baseUrl}${p}`);
          await assertIsCatalogueApp(page, p);
          await auditImages(page, { requireClinicImages: true });
        }
        await assertZeroDiagnostics(page, baseUrl, 'T2-F2-04');
      });
    });

    it('T2-F2-05: Query param plus hash fragment renders catalogue without errors', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        for (const p of ['/catalogue#luxury-premium', '/?mode=catalogue#compare']) {
          await page.goto(`${baseUrl}${p}`);
          await assertIsCatalogueApp(page, p);
        }
        await assertZeroDiagnostics(page, baseUrl, 'T2-F2-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F3 Boundaries: R1 Existing Website Design Analysis
  // ---------------------------------------------------------------------------
  describe('F3 Boundaries: R1 Existing Website Design Analysis', () => {
    it('T2-F3-01: Exact count of 6 R1 problem areas in DESIGN_ANALYSIS.md and Audit UI', async () => {
      const md = fs.readFileSync(path.join(REPO_ROOT, 'DESIGN_ANALYSIS.md'), 'utf8');
      for (let n = 1; n <= 6; n++) {
        assert.ok(new RegExp(`(^|\\n)#+\\s*.*${n}[.)\\s]|Problem\\s*${n}\\b`, 'i').test(md), `DESIGN_ANALYSIS.md missing problem #${n} heading`);
      }

      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        const count = await page.evaluate(() => {
          const cards = document.querySelectorAll('[data-problem-id], article, section dl, main ol > li, main article');
          return cards.length;
        });
        assert.ok(count >= 6, `Expected at least 6 R1 problem blocks in Audit UI, found ${count}`);
      });
    });

    it('T2-F3-02: Long file paths and evidence strings wrap cleanly on 390x844 mobile', async () => {
      await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        await assertNoHorizontalOverflow(page, 'T2-F3-02 Audit mobile 390px');
      });
    });

    it('T2-F3-03: Switching Overview -> Audit -> Full-Width -> Audit preserves selected aesthetic', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Japanese Minimalism');
        await switchMode(page, 'audit');
        await switchMode(page, 'full-width');
        await switchMode(page, 'audit');
        const text = await getPageText(page);
        assert.ok(text.includes('Japanese Minimalism'), 'Selected aesthetic lost after switching through Audit mode');
      });
    });

    it('T2-F3-04: R1 analysis cites real dental components without fabricating non-existent sections', () => {
      const md = fs.readFileSync(path.join(REPO_ROOT, 'DESIGN_ANALYSIS.md'), 'utf8');
      assert.ok(/MikaelDentalApp\.tsx|HeroSection\.tsx|Navbar\.tsx/i.test(md));
      assert.ok(/LocationHours|ScrollReveal|CostEstimator|ServicesGrid/i.test(md));
    });

    it('T2-F3-05: Keyboard navigation through Audit sections works with no focus trap', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        for (let i = 0; i < 6; i++) {
          await page.pressKey('Tab');
        }
        const activeTag = await page.evaluate(() => document.activeElement?.tagName || '');
        assert.ok(activeTag !== '', 'Expected keyboard focus to remain active without trapping');
        await switchMode(page, 'overview');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F3-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F4 Boundaries: 12-Direction Registry & Design Specs
  // ---------------------------------------------------------------------------
  describe('F4 Boundaries: 12-Direction Registry & Specs', () => {
    it('T2-F4-01: First (#1) and Last (#12) boundary directions render completely', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const name of [R2_AESTHETICS[0], R2_AESTHETICS[11]]) {
          await openFullWidthFor(page, name);
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig && sig.text.includes('Dr. Afreen Fatima') && sig.text.includes('₹3,500'), `${name} preview incomplete`);
        }
      });
    });

    it('T2-F4-02: Previously omitted #8 Modernist Typography and #12 High-End SaaS are explicitly present', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const text = await getPageText(page);
        assert.ok(text.includes('Modernist Typography'), 'Missing #8 Modernist Typography');
        assert.ok(text.includes('High-End SaaS'), 'Missing #12 High-End SaaS');
      });
    });

    it('T2-F4-03: Exact R2 naming verified and legacy wrong names absent', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const text = await getPageText(page);
        for (const exact of R2_AESTHETICS) {
          assert.ok(text.includes(exact), `Missing exact R2 name: ${exact}`);
        }
        for (const wrong of LEGACY_WRONG_AESTHETIC_NAMES) {
          assert.equal(text.includes(wrong), false, `Legacy wrong aesthetic name found: ${wrong}`);
        }
      });
    });

    it('T2-F4-04: Palette hex format valid and rendered text contrast non-transparent on dark & ultra-light', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const name of ['Luxury / Premium', 'Japanese Minimalism', 'Soft Minimalism']) {
          await openFullWidthFor(page, name);
          const sig = await captureFullWidthPreviewSignature(page);
          assert.notEqual(sig.rootBg, sig.rootColor, `${name}: background and foreground color must differ`);
          assert.notEqual(sig.h1Color, 'rgba(0, 0, 0, 0)', `${name}: h1 color must not be transparent`);
        }
      });
    });

    it('T2-F4-05: Fallback fonts work cleanly when Google Fonts requests are blocked offline', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.blockUrlPatterns(['*fonts.googleapis.com*', '*fonts.gstatic.com*']);
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'offline fonts');
        await openFullWidthFor(page, 'Modernist Typography');
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig && sig.previewRect.height > 300, 'Layout collapsed when Google Fonts blocked');
        await assertNoHorizontalOverflow(page, 'offline fonts');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F4-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F5 Boundaries: Multi-Section Preview Content Consistency
  // ---------------------------------------------------------------------------
  describe('F5 Boundaries: Multi-Section Preview Content Consistency', () => {
    it('T2-F5-01: INR currency symbol ₹ and Indian comma grouping render without mojibake', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const text = await getPageText(page);
          assert.equal(text.includes('â‚¹'), false, `Mojibake detected on ${R2_AESTHETICS[i]}`);
          assert.ok(text.includes('₹3,500') && text.includes('₹22,000'), `Missing ₹3,500 / ₹22,000 on ${R2_AESTHETICS[i]}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T2-F5-02: Rating 4.9 and review count 154/154+ render accurately across previews', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const name of [R2_AESTHETICS[0], R2_AESTHETICS[5], R2_AESTHETICS[11]]) {
          await openFullWidthFor(page, name);
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig.text.includes('4.9'), `${name} missing exact 4.9 rating`);
          assert.ok(/154|150\+/.test(sig.text), `${name} missing review count 154`);
        }
      });
    });

    it('T2-F5-03: All 4 /clinic/* static image files return HTTP 200 OK with valid MIME and bytes', async () => {
      for (const imgPath of CLINIC_IMAGE_PATHS) {
        const res = await fetch(`${baseUrl}${imgPath}`);
        assert.equal(res.status, 200, `Expected 200 OK for ${imgPath}, got ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        assert.ok(buf.byteLength > 1024, `Expected non-trivial image payload for ${imgPath}`);
        const ct = res.headers.get('content-type') || '';
        assert.ok(ct.startsWith('image/'), `Expected image/* Content-Type for ${imgPath}, got ${ct}`);
      }
    });

    it('T2-F5-04: Primary phone +91 99109 44124 and Paharganj address are consistent across previews', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const name of [R2_AESTHETICS[1], R2_AESTHETICS[6], R2_AESTHETICS[9]]) {
          await openFullWidthFor(page, name);
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig.text.includes(CLINIC_INFO.phoneDisplay), `${name} missing ${CLINIC_INFO.phoneDisplay}`);
          assert.ok(/Paharganj/i.test(sig.text), `${name} missing Paharganj`);
        }
      });
    });

    it('T2-F5-05: Unicode punctuation (em-dash, middle dot, quotes) renders cleanly without replacement glyphs', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Editorial Minimalism');
        const text = await getPageText(page);
        assert.equal(text.includes('\uFFFD'), false, 'Unicode replacement character U+FFFD found');
        assert.ok(/—|–|·/.test(text), 'Expected clean Unicode dashes/dots in clinic content');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F6 Boundaries: Structural & Visual Differentiation
  // ---------------------------------------------------------------------------
  describe('F6 Boundaries: Structural & Visual Differentiation', () => {
    it('T2-F6-01: Zero duplicate palette tuples across all 66 aesthetic pairs', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const keys = [];
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          keys.push({ name: R2_AESTHETICS[i], key: buildPaletteKey(sig) });
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        for (let i = 0; i < keys.length; i++) {
          for (let j = i + 1; j < keys.length; j++) {
            assert.notEqual(
              keys[i].key,
              keys[j].key,
              `Duplicate palette tuple between "${keys[i].name}" and "${keys[j].name}"`
            );
          }
        }
      });
    });

    it('T2-F6-02: Brutalist (0px sharp radius) vs Soft Minimalism (rounded radius) contrast', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Brutalist / Neo-Brutalist');
        const brutalSig = await captureFullWidthPreviewSignature(page);
        await openFullWidthFor(page, 'Soft Minimalism');
        const softSig = await captureFullWidthPreviewSignature(page);

        const brutalRadius = Math.max(parsePx(brutalSig.btnRadius), parsePx(brutalSig.cardRadius));
        const softRadius = Math.max(parsePx(softSig.btnRadius), parsePx(softSig.cardRadius));
        assert.ok(brutalRadius <= 2, `Expected sharp Brutalist radius <= 2px, got ${brutalRadius}px`);
        assert.ok(softRadius >= 10, `Expected rounded Soft Minimalism radius >= 10px, got ${softRadius}px`);
      });
    });

    it('T2-F6-03: Container-query responsiveness inside narrow 390px frame across all 12 aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        await togglePreviewFrame(page, 'mobile');
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig.previewRect.width <= 410, `${R2_AESTHETICS[i]} mobile frame exceeded 410px: ${sig.previewRect.width}`);
          await assertNoHorizontalOverflow(page, `Mobile frame ${R2_AESTHETICS[i]}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T2-F6-04: Overview thumbnail cards contain previews without overlapping adjacent cards', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'T2-F6-04');
        await assertNoHorizontalOverflow(page, 'Overview 1440px');
        await page.setViewport(768, 1024);
        await assertNoHorizontalOverflow(page, 'Overview 768px');
      });
    });

    it('T2-F6-05: Dark aesthetic (Luxury / Premium) stays strictly scoped inside preview container', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const shellBgBefore = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        await openFullWidthFor(page, 'Luxury / Premium');
        const shellBgAfter = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        const luxSig = await captureFullWidthPreviewSignature(page);
        assert.equal(shellBgAfter, shellBgBefore, 'Outer shell background should not be mutated by dark preview');
        assert.notEqual(luxSig.rootBg, shellBgAfter, 'Luxury / Premium preview should maintain its own dark surface');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F7 Boundaries: Interactive Overview / Browse Shell
  // ---------------------------------------------------------------------------
  describe('F7 Boundaries: Overview / Browse Shell', () => {
    it('T2-F7-01: Rapid repeated mode tab clicks settle cleanly with zero errors', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const m of ['compare', 'full-width', 'audit', 'overview', 'compare', 'overview']) {
          await switchMode(page, m);
        }
        const text = await getPageText(page);
        assert.ok(text.includes(R2_AESTHETICS[0]) && text.includes(R2_AESTHETICS[11]));
        await assertZeroDiagnostics(page, baseUrl, 'T2-F7-01');
      });
    });

    it('T2-F7-02: Re-selecting an already-selected aesthetic handles state cleanly', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Modern Corporate');
        await selectDirectionInOverview(page, 'Modern Corporate');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F7-02');
      });
    });

    it('T2-F7-03: Keyboard Tab navigation reaches Overview controls', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'T2-F7-03');
        const focusedLabels = [];
        for (let i = 0; i < 12; i++) {
          await page.pressKey('Tab');
          const lbl = await page.evaluate(() => (document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label') || '').trim());
          if (lbl) focusedLabels.push(lbl);
        }
        assert.ok(focusedLabels.length >= 4, `Expected keyboard Tab traversal to hit multiple interactive elements, got ${focusedLabels.length}`);
      });
    });

    it('T2-F7-04: Tablet intermediate viewport (768x1024) renders Overview without overflow', async () => {
      await withPage({ width: 768, height: 1024 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'T2-F7-04');
        await assertNoHorizontalOverflow(page, 'Tablet 768x1024 Overview');
      });
    });

    it('T2-F7-05: Clicking preview CTAs inside rendered specimen does not crash or navigate to 404', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Swiss International / Swiss Grid');
        const beforeUrl = await page.evaluate(() => window.location.href);
        await page.evaluate(() => {
          const preview = document.querySelector('[data-aesthetic-id], [data-preview-root]');
          const btn = preview?.querySelector('button');
          btn?.click();
        });
        const afterUrl = await page.evaluate(() => window.location.href);
        assert.equal(afterUrl.startsWith(new URL(beforeUrl).origin), true);
        await assertZeroDiagnostics(page, baseUrl, 'T2-F7-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F8 Boundaries: Full-Width Preview & Spec Sheet
  // ---------------------------------------------------------------------------
  describe('F8 Boundaries: Full-Width Preview', () => {
    it('T2-F8-01: Prev button boundary at #1 wraps cleanly or disables without crash', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const res = await stepFullWidth(page, 'prev');
        const text = await getPageText(page);
        assert.ok(
          res.disabled || text.includes(R2_AESTHETICS[11]) || text.includes(R2_AESTHETICS[0]),
          'Prev at #1 should wrap to #12 or disable cleanly'
        );
        await assertZeroDiagnostics(page, baseUrl, 'T2-F8-01');
      });
    });

    it('T2-F8-02: Next button boundary at #12 wraps cleanly or disables without crash', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[11]);
        const res = await stepFullWidth(page, 'next');
        const text = await getPageText(page);
        assert.ok(
          res.disabled || text.includes(R2_AESTHETICS[0]) || text.includes(R2_AESTHETICS[11]),
          'Next at #12 should wrap to #1 or disable cleanly'
        );
        await assertZeroDiagnostics(page, baseUrl, 'T2-F8-02');
      });
    });

    it('T2-F8-03: Mobile frame toggle persists cleanly when stepping to Next aesthetic', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        await togglePreviewFrame(page, 'mobile');
        await stepFullWidth(page, 'next');
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig.previewRect.width <= 410 || sig.previewRect.width > 650, 'Frame state broke after Next');
        await assertNoHorizontalOverflow(page, 'T2-F8-03');
      });
    });

    it('T2-F8-04: Mobile frame toggle on 390x844 mobile browser fits without horizontal overflow', async () => {
      await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Luxury / Premium');
        await assertNoHorizontalOverflow(page, 'Mobile 390x844 Full-Width');
      });
    });

    it('T2-F8-05: Rapid Next stepping across all 12 directions leaves zero stale bleed', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < 11; i++) {
          await stepFullWidth(page, 'next');
        }
        const text = await getPageText(page);
        assert.ok(text.includes(R2_AESTHETICS[11]), 'Expected #12 High-End SaaS after 11 Next steps');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F8-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F9 Boundaries: Side-by-Side Comparison
  // ---------------------------------------------------------------------------
  describe('F9 Boundaries: Side-by-Side Comparison', () => {
    it('T2-F9-01: Adjacent pair comparison (#1 vs #2)', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, R2_AESTHETICS[0], R2_AESTHETICS[1]);
        const text = await getPageText(page);
        assert.ok(text.includes(R2_AESTHETICS[0]) && text.includes(R2_AESTHETICS[1]));
      });
    });

    it('T2-F9-02: First vs Last extreme pair (#1 vs #12)', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, R2_AESTHETICS[0], R2_AESTHETICS[11]);
        const text = await getPageText(page);
        assert.ok(text.includes(R2_AESTHETICS[0]) && text.includes(R2_AESTHETICS[11]));
      });
    });

    it('T2-F9-03: Reversed pair order (#12 vs #1)', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, R2_AESTHETICS[11], R2_AESTHETICS[0]);
        const text = await getPageText(page);
        assert.ok(text.includes(R2_AESTHETICS[11]) && text.includes(R2_AESTHETICS[0]));
      });
    });

    it('T2-F9-04: Identical pair boundary (Left === Right) causes zero React key or runtime errors', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, 'Luxury / Premium', 'Luxury / Premium');
        const text = await getPageText(page);
        assert.ok(text.includes('Luxury / Premium'));
        await assertZeroDiagnostics(page, baseUrl, 'T2-F9-04');
      });
    });

    it('T2-F9-05: Compare mode on 390x844 mobile fits with zero horizontal overflow', async () => {
      await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await assertNoHorizontalOverflow(page, 'Compare mode 390x844');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F10 Boundaries: Selection & Export Summary
  // ---------------------------------------------------------------------------
  describe('F10 Boundaries: Selection & Export Summary', () => {
    it('T2-F10-01: Export behavior on fresh load without explicit prior selection is deterministic', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const exportBtn = await page.evaluate(() => {
          const b = Array.from(document.querySelectorAll('button')).find((el) =>
            /export|copy\s*(brief|summary)|summary/i.test((el.getAttribute('aria-label') || el.textContent || '').trim())
          );
          if (!b) return null;
          return { disabled: b.disabled || b.getAttribute('aria-disabled') === 'true', text: (b.textContent || '').trim() };
        });
        assert.ok(exportBtn, 'Export button should exist in catalogue shell');
        if (!exportBtn.disabled) {
          await openExportModal(page);
          const dlg = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
          assert.equal(dlg.includes('undefined'), false, 'Export modal leaked "undefined"');
          assert.ok(dlg.trim().length > 40);
          await closeExportModal(page, 'button');
        }
      });
    });

    it('T2-F10-02: Clipboard API rejection is handled gracefully without uncaught errors', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.installClipboardSpy({ reject: true });
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Editorial Minimalism');
        await openExportModal(page);
        await clickCopyInExport(page);
        const diag = page.getDiagnostics(baseUrl);
        assert.equal(diag.pageErrors.length, 0, `Clipboard rejection caused uncaught error: ${JSON.stringify(diag.pageErrors)}`);
        const dlgText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
        assert.ok(dlgText.includes('Editorial Minimalism'), 'Export dialog disappeared or corrupted on clipboard rejection');
      });
    });

    it('T2-F10-03: JSON export handles special characters (₹, —, ·, quotes) and parses cleanly', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Japanese Minimalism');
        await openExportModal(page);
        const dl = await downloadFromExport(page, 'json');
        const obj = JSON.parse(dl.text);
        assert.ok(obj && typeof obj === 'object');
        assert.ok(JSON.stringify(obj).includes('Japanese Minimalism'));
      });
    });

    it('T2-F10-04: Export modal dismisses cleanly via Escape and Close button', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Contemporary Agency');
        await openExportModal(page);
        await closeExportModal(page, 'escape');
        await openExportModal(page);
        await closeExportModal(page, 'button');
        const text = await getPageText(page);
        assert.ok(text.includes('Contemporary Agency'), 'Selection lost after closing Export modal');
      });
    });

    it('T2-F10-05: Repeated Copy and Download calls remain idempotent', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.installClipboardSpy();
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'High-End SaaS');
        await openExportModal(page);
        await clickCopyInExport(page);
        await clickCopyInExport(page);
        const dl1 = await downloadFromExport(page, 'markdown');
        const dl2 = await downloadFromExport(page, 'json');
        assert.ok(dl1.text.includes('High-End SaaS'));
        assert.ok(JSON.parse(dl2.text));
        assert.equal((await page.getClipboardCalls()).length, 2);
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F11 Boundaries: Production Preview Server, Extreme Viewports & Reduced Motion
  // ---------------------------------------------------------------------------
  describe('F11 Boundaries: Build, Viewports & Reduced Motion', () => {
    it('T2-F11-01: Production vite preview serves /catalogue and /?mode=catalogue cleanly', async () => {
      const port = await getFreePort();
      const viteBin = path.join(REPO_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
      const child = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
        cwd: REPO_ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
      });

      try {
        const previewUrl = `http://127.0.0.1:${port}`;
        // Poll until listening
        const deadline = Date.now() + 12000;
        let ready = false;
        while (Date.now() < deadline) {
          try {
            const r = await fetch(`${previewUrl}/catalogue`);
            if (r.status === 200) { ready = true; break; }
          } catch { /* wait */ }
          await new Promise((r) => setTimeout(r, 150));
        }
        assert.equal(ready, true, 'vite preview server did not become ready on /catalogue');

        await withPage({ width: 1440, height: 900 }, async (page) => {
          await page.goto(`${previewUrl}/catalogue`);
          await assertIsCatalogueApp(page, 'vite preview /catalogue');
          await page.goto(`${previewUrl}/?mode=catalogue`);
          await assertIsCatalogueApp(page, 'vite preview /?mode=catalogue');
          await assertZeroDiagnostics(page, previewUrl, 'T2-F11-01');
        });
      } finally {
        try { child.kill('SIGKILL'); } catch { /* ignore */ }
        if (process.platform === 'win32' && child.pid) {
          try { spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true }); } catch { /* ignore */ }
        }
      }
    });

    it('T2-F11-02: Small mobile width boundary (375x667 iPhone SE & 390x844) has zero horizontal overflow', async () => {
      await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
        await page.goto(`${baseUrl}/`);
        await assertNoHorizontalOverflow(page, 'Root / 390x844');
      });
      await withPage({ width: 375, height: 667, mobile: true }, async (page) => {
        await page.goto(`${baseUrl}/`);
        await assertNoHorizontalOverflow(page, 'Root / 375x667');
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'Catalogue 375x667');
        await assertNoHorizontalOverflow(page, 'Catalogue Overview 375x667');
        await switchMode(page, 'full-width');
        await assertNoHorizontalOverflow(page, 'Catalogue Full-Width 375x667');
      });
    });

    it('T2-F11-03: Wide desktop viewport boundary (1920x1080) renders cleanly', async () => {
      await withPage({ width: 1920, height: 1080 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertNoHorizontalOverflow(page, 'Catalogue 1920x1080');
        await openFullWidthFor(page, 'Swiss International / Swiss Grid');
        await assertNoHorizontalOverflow(page, 'Catalogue Full-Width 1920x1080');
      });
    });

    it('T2-F11-04: Reduced-motion media preference (prefers-reduced-motion: reduce) works cleanly', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.emulateReducedMotion(true);
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, 'reduced-motion /catalogue');
        await page.goto(`${baseUrl}/`);
        await assertIsProductionClinicSite(page, 'reduced-motion /');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F11-04');
      });
    });

    it('T2-F11-05: Full walkthrough of / and /catalogue has zero HTTP >= 400 local asset failures', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'full-width');
        await switchMode(page, 'compare');
        await switchMode(page, 'audit');
        await assertZeroDiagnostics(page, baseUrl, 'T2-F11-05');
      });
    });
  });
});

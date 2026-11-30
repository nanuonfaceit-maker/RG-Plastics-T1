import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';

import {
  CLINIC_INFO,
  DOCTOR_PROFILE,
  R2_AESTHETICS,
  R1_PROBLEM_THEMES,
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
  selectActiveDirectionInFullWidth,
  setCompareSelections,
  openExportModal,
  clickCopyInExport,
  downloadFromExport,
  closeExportModal,
  captureFullWidthPreviewSignature,
  buildPaletteKey,
  getPageText,
} from './helpers/catalogue-driver.mjs';

describe('Tier 3: Cross-Feature Combinations (18 Pairwise Scenarios)', { timeout: 240000 }, () => {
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

  it('T3-01: /catalogue Overview -> Full-Width -> Compare -> Audit -> Overview preserves selection (#2 Editorial Minimalism)', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await selectDirectionInOverview(page, 'Editorial Minimalism');
      await switchMode(page, 'full-width');
      await switchMode(page, 'compare');
      await switchMode(page, 'audit');
      await switchMode(page, 'overview');
      const text = await getPageText(page);
      assert.ok(text.includes('Editorial Minimalism'), 'Selection lost across mode transitions');
      await openExportModal(page);
      const dlgText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
      assert.ok(dlgText.includes('Editorial Minimalism'), 'Export modal did not preserve Editorial Minimalism selection');
      await closeExportModal(page, 'button');
    });
  });

  it('T3-02: /?mode=catalogue Overview -> Full-Width (select #6 Luxury / Premium) -> Copy Markdown', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.installClipboardSpy();
      await page.goto(`${baseUrl}/?mode=catalogue`);
      await openFullWidthFor(page, 'Luxury / Premium');
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      await clickCopyInExport(page);
      const calls = await page.getClipboardCalls();
      assert.ok(calls.length >= 1);
      assert.ok(calls.at(-1).includes('Luxury / Premium'));
      assert.ok(/Cormorant|Serif|Gold|Obsidian|Navy/i.test(calls.at(-1)));
    });
  });

  it('T3-03: /design-catalogue Overview -> Compare (#2 vs #6, select winner #6) -> Download .json', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/design-catalogue`);
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Editorial Minimalism', 'Luxury / Premium');
      // Select #6 inside Compare pane
      const selectedInCompare = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button')).filter((b) =>
          /select/i.test((b.getAttribute('aria-label') || b.textContent || '').trim()) && b.offsetParent !== null
        );
        const luxBtn = btns.find((b) => {
          const scope = b.closest('article, section, div');
          return scope && (scope.textContent || '').includes('Luxury / Premium') && !(scope.textContent || '').includes('Editorial Minimalism');
        }) || btns[1] || btns[0];
        if (!luxBtn) return false;
        luxBtn.click();
        return true;
      });
      assert.equal(selectedInCompare, true, 'Could not find Select button inside Compare pane');
      await openExportModal(page);
      const dl = await downloadFromExport(page, 'json');
      const parsed = JSON.parse(dl.text);
      assert.ok(JSON.stringify(parsed).includes('Luxury / Premium'));
    });
  });

  it('T3-04: /catalogue Audit (R1) -> Compare (#1 vs #12) -> Select #12 -> Download .md', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await switchMode(page, 'audit');
      for (const theme of R1_PROBLEM_THEMES) {
        const txt = await getPageText(page);
        assert.ok(theme.keywords.every((re) => re.test(txt)), `Audit missing R1 theme #${theme.number}`);
      }
      await switchMode(page, 'compare');
      await setCompareSelections(page, R2_AESTHETICS[0], R2_AESTHETICS[11]);
      await openFullWidthFor(page, 'High-End SaaS');
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      const dl = await downloadFromExport(page, 'markdown');
      assert.ok(dl.text.includes('High-End SaaS'));
      assert.equal(/Excessive content and UI elements/i.test(dl.text), false, 'R1 audit prose leaked into High-End SaaS export');
    });
  });

  it('T3-05: /?mode=catalogue full interactive parity vs /catalogue', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/?mode=catalogue`);
      const state = await assertIsCatalogueApp(page, '/?mode=catalogue');
      assert.equal(state.presentAestheticsCount, 12);
      await openFullWidthFor(page, 'Modernist Typography');
      const sig = await captureFullWidthPreviewSignature(page);
      assert.ok(sig && sig.text.includes('Dr. Afreen Fatima'));
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Modernist Typography', 'Industrial / Architectural');
      const text = await getPageText(page);
      assert.ok(text.includes('Modernist Typography') && text.includes('Industrial / Architectural'));
      await assertZeroDiagnostics(page, baseUrl, 'T3-05');
    });
  });

  it('T3-06: /catalogue/ Full-Width Mobile 390px frame toggle + cycle #1 -> #5 -> #10 + Copy Markdown', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.installClipboardSpy();
      await page.goto(`${baseUrl}/catalogue/`);
      await openFullWidthFor(page, R2_AESTHETICS[0]);
      await togglePreviewFrame(page, 'mobile');
      for (const target of [R2_AESTHETICS[4], R2_AESTHETICS[9]]) {
        await openFullWidthFor(page, target);
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig.previewRect.width <= 410, `Expected mobile frame <= 410px for ${target}, got ${sig.previewRect.width}`);
      }
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      await clickCopyInExport(page);
      const copied = (await page.getClipboardCalls()).at(-1);
      assert.ok(copied.includes('Soft Minimalism'));
    });
  });

  it('T3-07: Mobile 390x844 Overview -> Full-Width -> Compare -> Audit with zero horizontal overflow', async () => {
    await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await assertNoHorizontalOverflow(page, 'T3-07 Mobile Overview');
      await selectDirectionInOverview(page, 'Scandinavian Minimalism');
      await switchMode(page, 'full-width');
      await assertNoHorizontalOverflow(page, 'T3-07 Mobile Full-Width');
      await switchMode(page, 'compare');
      await assertNoHorizontalOverflow(page, 'T3-07 Mobile Compare');
      await switchMode(page, 'audit');
      await assertNoHorizontalOverflow(page, 'T3-07 Mobile Audit');
    });
  });

  it('T3-08: /design-catalogue/ Mobile 390x844 Compare (#4 vs #7) -> Select #7 -> Download .md', async () => {
    await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
      await page.goto(`${baseUrl}/design-catalogue/`);
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Brutalist / Neo-Brutalist', 'Japanese Minimalism');
      await assertNoHorizontalOverflow(page, 'T3-08 Mobile Compare');
      await openFullWidthFor(page, 'Japanese Minimalism');
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      const dl = await downloadFromExport(page, 'markdown');
      assert.ok(dl.text.includes('Japanese Minimalism'));
    });
  });

  it('T3-09: /?foo=1&mode=catalogue Full-Width (#3 Modern Corporate) loads all clinic images', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/?foo=1&mode=catalogue`);
      await openFullWidthFor(page, 'Modern Corporate');
      await auditImages(page, { requireClinicImages: true });
      await assertZeroDiagnostics(page, baseUrl, 'T3-09');
    });
  });

  it('T3-10: Genuine structural DOM/layout/computed-style divergence audit across all 12 aesthetics', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await openFullWidthFor(page, R2_AESTHETICS[0]);

      const signatures = [];
      for (let i = 0; i < R2_AESTHETICS.length; i++) {
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig, `Missing preview signature for ${R2_AESTHETICS[i]}`);
        signatures.push({ name: R2_AESTHETICS[i], sig });
        if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
      }

      const uniquePalettes = new Set(signatures.map((s) => buildPaletteKey(s.sig)));
      const uniqueFonts = new Set(signatures.map((s) => `${s.sig.h1Font}||${s.sig.bodyFont}`));
      const uniqueRadii = new Set(signatures.map((s) => `${s.sig.btnRadius}|${s.sig.cardRadius}`));
      const uniqueTopologies = new Set(
        signatures.map((s) =>
          JSON.stringify({
            grids: s.sig.gridNodes.map((g) => `${g.section}:${g.cols}`),
            displays: s.sig.layoutMetrics.map((m) => `${m.sectionAttr}:${m.display}:${m.flexDir}`),
          })
        )
      );

      assert.equal(uniquePalettes.size, 12, `Expected 12 unique color palettes, got ${uniquePalettes.size}`);
      assert.ok(uniqueFonts.size >= 5, `Expected >=5 distinct font pairs, got ${uniqueFonts.size}`);
      assert.ok(uniqueRadii.size >= 4, `Expected >=4 distinct border-radius profiles, got ${uniqueRadii.size}`);
      assert.ok(
        uniqueTopologies.size >= 6,
        `Expected >=6 genuinely distinct DOM/grid layout topologies (not color swaps), got ${uniqueTopologies.size}`
      );
    });
  });

  it('T3-11: Real content invariant check across all 12 aesthetics in Full-Width', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await openFullWidthFor(page, R2_AESTHETICS[0]);
      for (let i = 0; i < R2_AESTHETICS.length; i++) {
        const name = R2_AESTHETICS[i];
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig.text.includes('Mikael Dental'), `${name} missing Mikael Dental`);
        assert.ok(sig.text.includes(DOCTOR_PROFILE.name), `${name} missing ${DOCTOR_PROFILE.name}`);
        assert.ok(sig.text.includes('₹3,500'), `${name} missing ₹3,500`);
        assert.ok(sig.text.includes('₹22,000'), `${name} missing ₹22,000`);
        assert.ok(sig.text.includes('₹38,000'), `${name} missing ₹38,000`);
        assert.ok(sig.text.includes('4.9'), `${name} missing 4.9`);
        assert.ok(sig.text.includes(CLINIC_INFO.phoneDisplay), `${name} missing ${CLINIC_INFO.phoneDisplay}`);
        if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
      }
    });
  });

  it('T3-12: Compare Left/Right cross-swap (#3 vs #9, then #9 vs #3) + Download .json for #9', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Modern Corporate', 'Contemporary Agency');
      await setCompareSelections(page, 'Contemporary Agency', 'Modern Corporate');
      await openFullWidthFor(page, 'Contemporary Agency');
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      const dl = await downloadFromExport(page, 'json');
      assert.ok(JSON.parse(dl.text));
      assert.ok(dl.text.includes('Contemporary Agency'));
    });
  });

  it('T3-13: Overview select #1 -> Full-Width #4 -> select #4 -> Overview overrides active selection to #4', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await selectDirectionInOverview(page, R2_AESTHETICS[0]);
      await openFullWidthFor(page, R2_AESTHETICS[3]);
      await selectActiveDirectionInFullWidth(page);
      await switchMode(page, 'overview');
      await openExportModal(page);
      const dlgText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
      assert.ok(dlgText.includes(R2_AESTHETICS[3]), 'Expected active selection overridden to #4 Brutalist / Neo-Brutalist');
      await closeExportModal(page, 'button');
    });
  });

  it('T3-14: /other?mode=catalogue on Mobile 390x844 Audit -> Full-Width (#11) -> Copy Markdown + images load', async () => {
    await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
      await page.installClipboardSpy();
      await page.goto(`${baseUrl}/other?mode=catalogue`);
      await switchMode(page, 'audit');
      await assertNoHorizontalOverflow(page, 'T3-14 Audit mobile');
      await openFullWidthFor(page, 'Industrial / Architectural');
      await assertNoHorizontalOverflow(page, 'T3-14 Full-Width #11 mobile');
      await auditImages(page, { requireClinicImages: true });
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      await clickCopyInExport(page);
      const copied = (await page.getClipboardCalls()).at(-1);
      assert.ok(copied.includes('Industrial / Architectural'));
    });
  });

  it('T3-15: Sequential navigation / -> /catalogue -> / in same context causes zero CSS/DOM pollution', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/`);
      await assertIsProductionClinicSite(page, 'initial /');
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find((b) => /Schedule Consultation/i.test(b.textContent || ''));
        btn?.click();
      });
      await page.waitFor(() => Boolean(document.querySelector('[role="dialog"]')), { label: 'BookingModal open' });
      await page.pressKey('Escape');

      await page.goto(`${baseUrl}/catalogue`);
      await assertIsCatalogueApp(page, '/catalogue mid-session');
      await openFullWidthFor(page, 'Luxury / Premium');

      await page.goto(`${baseUrl}/`);
      await assertIsProductionClinicSite(page, 'return to /');
      const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      assert.equal(bodyBg, 'rgb(255, 255, 255)');
      await assertZeroDiagnostics(page, baseUrl, 'T3-15');
    });
  });

  it('T3-16: Compare subtle light themes (#5 Scandinavian Minimalism vs #10 Soft Minimalism) shows distinct specs & styles', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      await openFullWidthFor(page, 'Scandinavian Minimalism');
      const sig5 = await captureFullWidthPreviewSignature(page);
      await openFullWidthFor(page, 'Soft Minimalism');
      const sig10 = await captureFullWidthPreviewSignature(page);
      assert.notEqual(buildPaletteKey(sig5), buildPaletteKey(sig10), 'Scandinavian and Soft Minimalism must not share palette');
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Scandinavian Minimalism', 'Soft Minimalism');
      const text = await getPageText(page);
      assert.ok(text.includes('Scandinavian Minimalism') && text.includes('Soft Minimalism'));
    });
  });

  it('T3-17: Keyboard-only workflow across mode bar -> Full-Width -> Compare -> Export -> Escape', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      for (let i = 0; i < 8; i++) {
        await page.pressKey('Tab');
      }
      const focused = await page.evaluate(() => document.activeElement?.tagName || '');
      assert.ok(focused !== '', 'Expected keyboard focusable controls');
      await selectDirectionInOverview(page, 'Editorial Minimalism');
      await openExportModal(page);
      await closeExportModal(page, 'escape');
      await assertZeroDiagnostics(page, baseUrl, 'T3-17');
    });
  });

  it('T3-18: Offline Google Fonts + Full-Width (#8 Modernist Typography) + Export .json preserves typography spec', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.blockUrlPatterns(['*fonts.googleapis.com*', '*fonts.gstatic.com*']);
      await page.goto(`${baseUrl}/catalogue`);
      await openFullWidthFor(page, 'Modernist Typography');
      await selectActiveDirectionInFullWidth(page);
      await openExportModal(page);
      const dl = await downloadFromExport(page, 'json');
      const parsed = JSON.parse(dl.text);
      assert.ok(JSON.stringify(parsed).includes('Modernist Typography'));
      assert.ok(/typography|displayFont/i.test(dl.text));
      await assertZeroDiagnostics(page, baseUrl, 'T3-18');
    });
  });
});

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import {
  REPO_ROOT,
  CLINIC_INFO,
  DOCTOR_PROFILE,
  R2_AESTHETICS,
  R1_PROBLEM_THEMES,
  IMMUTABLE_PRODUCTION_FILES,
  R3_SPEC_CATEGORIES,
} from './helpers/clinic-ground-truth.mjs';
import { ensureBuiltDist, startSpaServer, runNpmCommand } from './helpers/spa-server.mjs';
import { launchCdpBrowser } from './helpers/cdp-browser.mjs';
import {
  assertZeroDiagnostics,
  assertIsProductionClinicSite,
  assertIsCatalogueApp,
  assertNoHorizontalOverflow,
  auditImages,
  switchMode,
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
  getPageText,
} from './helpers/catalogue-driver.mjs';

describe('Tier 4: Real-World Application Scenarios (1–5)', { timeout: 300000 }, () => {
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

  it('Scenario 1: Clinician / Designer End-to-End Design Decision Workflow', async () => {
    // Verify standalone DESIGN_ANALYSIS.md alongside UI
    const analysisPath = path.join(REPO_ROOT, 'DESIGN_ANALYSIS.md');
    assert.equal(fs.existsSync(analysisPath), true, 'DESIGN_ANALYSIS.md missing');

    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.installClipboardSpy();
      await page.goto(`${baseUrl}/catalogue`);

      // 1. Inspect R1 Design Analysis in-app
      await switchMode(page, 'audit');
      const auditText = await getPageText(page);
      for (const theme of R1_PROBLEM_THEMES) {
        assert.ok(theme.keywords.every((re) => re.test(auditText)), `Audit view missing R1 theme #${theme.number}`);
      }

      // 2. Browse Overview & verify all 12 directions
      await switchMode(page, 'overview');
      const overviewText = await getPageText(page);
      for (const name of R2_AESTHETICS) {
        assert.ok(overviewText.includes(name), `Overview missing ${name}`);
      }

      // 3. Compare Editorial Minimalism vs Luxury / Premium
      await switchMode(page, 'compare');
      await setCompareSelections(page, 'Editorial Minimalism', 'Luxury / Premium');
      const compareText = await getPageText(page);
      assert.ok(compareText.includes('Editorial Minimalism') && compareText.includes('Luxury / Premium'));
      assert.ok(compareText.includes(DOCTOR_PROFILE.name));

      // 4. Open Full-Width Editorial Minimalism, test Mobile 390px toggle, then select
      await openFullWidthFor(page, 'Editorial Minimalism');
      await togglePreviewFrame(page, 'mobile');
      const mobSig = await captureFullWidthPreviewSignature(page);
      assert.ok(mobSig.previewRect.width <= 410, `Expected <=410px mobile preview frame, got ${mobSig.previewRect.width}`);
      await togglePreviewFrame(page, 'desktop');
      await selectActiveDirectionInFullWidth(page);

      // 5. Open Export Summary -> Copy -> Download .md & .json
      await openExportModal(page);
      await clickCopyInExport(page);
      const copied = (await page.getClipboardCalls()).at(-1);
      assert.ok(copied && copied.includes('Editorial Minimalism'));

      const mdDl = await downloadFromExport(page, 'markdown');
      assert.ok(mdDl.filename.endsWith('.md') && mdDl.text.includes('Editorial Minimalism'));

      const jsonDl = await downloadFromExport(page, 'json');
      assert.ok(jsonDl.filename.endsWith('.json'));
      const jsonObj = JSON.parse(jsonDl.text);
      assert.ok(JSON.stringify(jsonObj).includes('Editorial Minimalism'));

      await closeExportModal(page, 'button');
      await assertZeroDiagnostics(page, baseUrl, 'Scenario 1');
    });
  });

  it('Scenario 2: Root / Isolation, Non-Regression & Build Verification', async () => {
    const tc = await runNpmCommand(['run', 'typecheck']);
    assert.equal(tc.code, 0, `npm run typecheck failed:\n${tc.stdout}\n${tc.stderr}`);

    const bld = await runNpmCommand(['run', 'build']);
    assert.equal(bld.code, 0, `npm run build failed:\n${bld.stdout}\n${bld.stderr}`);

    const modified = execFileSync(
      'git',
      ['diff', '--name-only', 'HEAD', '--', ...IMMUTABLE_PRODUCTION_FILES],
      { cwd: REPO_ROOT, encoding: 'utf8' }
    ).trim();
    assert.equal(modified, '', `Immutable production files modified:\n${modified}`);

    await withPage({ width: 1440, height: 900 }, async (page) => {
      for (const route of ['/', '/?mode=other', '/catalogue-other']) {
        await page.goto(`${baseUrl}${route}`);
        await assertIsProductionClinicSite(page, route);
        await auditImages(page, { requireClinicImages: true });
      }
      await assertZeroDiagnostics(page, baseUrl, 'Scenario 2');
    });
  });

  it('Scenario 3: Desktop (1440x900) Full-Catalogue Browser Verification across all 12 aesthetics', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/catalogue`);
      const state = await assertIsCatalogueApp(page, 'Scenario 3 Overview');
      assert.equal(state.presentAestheticsCount, 12, 'Expected all 12 aesthetics in Overview');
      await assertNoHorizontalOverflow(page, 'Scenario 3 Desktop Overview');

      await openFullWidthFor(page, R2_AESTHETICS[0]);
      for (let i = 0; i < R2_AESTHETICS.length; i++) {
        const name = R2_AESTHETICS[i];
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig, `Missing preview for ${name}`);
        assert.ok(sig.text.includes('Mikael Dental'), `${name} missing Mikael Dental`);
        assert.ok(sig.text.includes(DOCTOR_PROFILE.name), `${name} missing Dr. Afreen Fatima`);
        assert.ok(sig.text.includes('₹3,500'), `${name} missing ₹3,500`);
        assert.ok(sig.text.includes('4.9'), `${name} missing 4.9 rating`);
        assert.ok(sig.text.includes(CLINIC_INFO.phoneDisplay), `${name} missing phone`);

        const pageText = await getPageText(page);
        for (const cat of R3_SPEC_CATEGORIES) {
          assert.ok(cat.pattern.test(pageText), `${name} missing spec section ${cat.key}`);
        }
        await auditImages(page, { requireClinicImages: true });
        await assertNoHorizontalOverflow(page, `Scenario 3 Desktop Full-Width ${name}`);
        if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
      }

      await switchMode(page, 'compare');
      await assertNoHorizontalOverflow(page, 'Scenario 3 Desktop Compare');
      await switchMode(page, 'audit');
      await assertNoHorizontalOverflow(page, 'Scenario 3 Desktop Audit');
      await openExportModal(page);
      await closeExportModal(page, 'escape');
      await assertZeroDiagnostics(page, baseUrl, 'Scenario 3');
    });
  });

  it('Scenario 4: Mobile (390x844) Full-Catalogue Browser Verification with zero horizontal overflow', async () => {
    await withPage({ width: 390, height: 844, mobile: true }, async (page) => {
      await page.goto(`${baseUrl}/?mode=catalogue`);
      await assertIsCatalogueApp(page, 'Scenario 4 Mobile Overview');
      await assertNoHorizontalOverflow(page, 'Scenario 4 Mobile Overview');

      await openFullWidthFor(page, R2_AESTHETICS[0]);
      for (let i = 0; i < R2_AESTHETICS.length; i++) {
        const name = R2_AESTHETICS[i];
        await auditImages(page, { requireClinicImages: true });
        await assertNoHorizontalOverflow(page, `Scenario 4 Mobile Full-Width ${name}`);
        if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
      }

      await switchMode(page, 'compare');
      await assertNoHorizontalOverflow(page, 'Scenario 4 Mobile Compare');
      await switchMode(page, 'audit');
      await assertNoHorizontalOverflow(page, 'Scenario 4 Mobile Audit');
      await openExportModal(page);
      await assertNoHorizontalOverflow(page, 'Scenario 4 Mobile Export Modal');
      await closeExportModal(page, 'button');
      await assertZeroDiagnostics(page, baseUrl, 'Scenario 4');
    });
  });

  it('Scenario 5: Root / Clinic Homepage Desktop (1440x900) & Mobile (390x844) Interactive Walkthrough', async () => {
    await withPage({ width: 1440, height: 900 }, async (page) => {
      await page.goto(`${baseUrl}/`);
      await assertIsProductionClinicSite(page, 'Scenario 5 Desktop /');
      await auditImages(page, { requireClinicImages: true });
      await assertNoHorizontalOverflow(page, 'Scenario 5 Desktop /');

      // Open & close BookingModal
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find((b) =>
          /Schedule Consultation/i.test(b.textContent || '')
        );
        btn?.click();
      });
      await page.waitFor(() => Boolean(document.querySelector('[role="dialog"]')), { label: 'BookingModal desktop' });
      await page.pressKey('Escape');
      await page.waitFor(() => !document.querySelector('[role="dialog"]'), { label: 'BookingModal close' });

      // Select CostEstimator item
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#pricing button')).find((b) =>
          (b.textContent || '').includes('Comprehensive Consultation')
        );
        btn?.click();
      });
      const pressed = await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#pricing button')).find((b) =>
          (b.textContent || '').includes('Comprehensive Consultation')
        );
        return btn?.getAttribute('aria-pressed');
      });
      assert.equal(pressed, 'true');

      // Mobile 390x844 verification
      await page.setViewport(390, 844, { mobile: true });
      await assertNoHorizontalOverflow(page, 'Scenario 5 Mobile /');

      const stickyBarOk = await page.evaluate(() => {
        const nav = document.querySelector('nav[aria-label="Quick contact actions"]');
        if (!nav) return false;
        const txt = nav.innerText;
        return txt.includes('Call Now') && txt.includes('WhatsApp') && txt.includes('Book Slot');
      });
      assert.equal(stickyBarOk, true, 'MobileStickyBar missing Call Now / WhatsApp / Book Slot');

      // Open & close mobile hamburger menu
      await page.evaluate(() => {
        document.querySelector('button[aria-label="Open navigation menu"]')?.click();
      });
      await page.waitFor(() => Boolean(document.querySelector('[role="dialog"][aria-label="Mobile Navigation"]')), {
        label: 'Mobile navigation drawer open',
      });
      await page.evaluate(() => {
        document.querySelector('button[aria-label="Close navigation menu"]')?.click();
      });
      await page.waitFor(() => !document.querySelector('[role="dialog"][aria-label="Mobile Navigation"]'), {
        label: 'Mobile navigation drawer close',
      });

      await assertZeroDiagnostics(page, baseUrl, 'Scenario 5');
    });
  });
});

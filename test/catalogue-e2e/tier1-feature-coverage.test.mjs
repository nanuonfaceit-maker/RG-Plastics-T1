import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import {
  REPO_ROOT,
  CLINIC_INFO,
  DOCTOR_PROFILE,
  TREATMENTS,
  TESTIMONIALS,
  R2_AESTHETICS,
  R1_PROBLEM_THEMES,
  DENTAL_COMPONENT_REFERENCES,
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
  inspectDirectionFromOverview,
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

describe('Tier 1: Feature Coverage (F1–F11)', { timeout: 240000 }, () => {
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
  // F1: Root `/` Isolation & Production Non-Regression
  // ---------------------------------------------------------------------------
  describe('F1: Root / Isolation & Production Non-Regression', () => {
    it('T1-F1-01: Root / renders production Mikael Dental hero without catalogue bleed', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        await assertIsProductionClinicSite(page, '/');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F1-01');
      });
    });

    it('T1-F1-02: Root / renders all production clinic sections intact', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        const text = await getPageText(page);
        for (const expected of [
          'Emergency',
          'Operatory & Treatment Suite',
          'Single-Sitting Root Canal (RCT)',
          '₹3,500',
          'Joe Payne',
          'Dr. Afreen Fatima',
          'Babu Ram Solanki Marg',
          CLINIC_INFO.phoneDisplay,
        ]) {
          assert.ok(text.includes(expected), `Expected production clinic text "${expected}" on /`);
        }
        const sectionIds = await page.evaluate(() =>
          ['treatments', 'pricing', 'clinic-tour', 'doctor', 'location', 'faqs', 'reviews', 'emergency', 'quiz'].filter((id) =>
            Boolean(document.getElementById(id))
          )
        );
        assert.equal(sectionIds.length, 9, `Expected all 9 clinic section landmarks, found: ${sectionIds.join(', ')}`);
      });
    });

    it('T1-F1-03: Root / interactive clinic controls remain functional', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        // 1. Toggle Clinic Tour space
        await page.evaluate(() => {
          const btn = Array.from(document.querySelectorAll('#clinic-tour button')).find((b) =>
            /Low-Anxiety Patient Lounge/i.test(b.textContent || '')
          );
          btn?.click();
        });
        const tourActive = await page.evaluate(() =>
          document.getElementById('clinic-tour')?.innerText.includes('slate-blue feature wall')
        );
        assert.equal(tourActive, true, 'ClinicTour tab should switch to Low-Anxiety Patient Lounge');

        // 2. Filter Services to Cosmetic
        await page.evaluate(() => {
          const btn = Array.from(document.querySelectorAll('#treatments button')).find((b) =>
            (b.textContent || '').trim() === 'Cosmetic'
          );
          btn?.click();
        });
        const cosmeticVisible = await page.evaluate(() => {
          const txt = document.getElementById('treatments')?.innerText || '';
          return txt.includes('Invisible Clear Aligners') && !txt.includes('Painless Wisdom Tooth Removal');
        });
        assert.equal(cosmeticVisible, true, 'ServicesGrid Cosmetic filter should filter catalog treatments');

        // 3. Select Cost Estimator item
        await page.evaluate(() => {
          const btn = Array.from(document.querySelectorAll('#pricing button')).find((b) =>
            (b.textContent || '').includes('In-Clinic Laser Smile Brightening')
          );
          btn?.click();
        });
        const pressed = await page.evaluate(() => {
          const btn = Array.from(document.querySelectorAll('#pricing button')).find((b) =>
            (b.textContent || '').includes('In-Clinic Laser Smile Brightening')
          );
          return btn?.getAttribute('aria-pressed');
        });
        assert.equal(pressed, 'true', 'CostEstimator item should toggle aria-pressed="true"');

        // 4. Open & close BookingModal via Escape
        await page.evaluate(() => {
          const btn = Array.from(document.querySelectorAll('button')).find((b) =>
            /Schedule Consultation/i.test(b.textContent || '')
          );
          btn?.click();
        });
        await page.waitFor(() => Boolean(document.querySelector('[role="dialog"]')), { label: 'BookingModal open' });
        await page.pressKey('Escape');
        await page.waitFor(() => !document.querySelector('[role="dialog"]'), { label: 'BookingModal close via Escape' });
        await assertZeroDiagnostics(page, baseUrl, 'T1-F1-03');
      });
    });

    it('T1-F1-04: Root / has zero catalogue CSS or UI bleed', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        const bleed = await page.evaluate(() => {
          const bodyBg = getComputedStyle(document.body).backgroundColor;
          const hasCatalogueShell = Boolean(document.querySelector('.catalogue-shell, [data-aesthetic-id]'));
          return { bodyBg, hasCatalogueShell };
        });
        assert.equal(bleed.bodyBg, 'rgb(255, 255, 255)', 'Root / body background should remain white');
        assert.equal(bleed.hasCatalogueShell, false, 'Root / must not mount catalogue shell DOM');
      });
    });

    it('T1-F1-05: Immutable production dental files and index.html are untouched', () => {
      for (const relPath of IMMUTABLE_PRODUCTION_FILES) {
        const abs = path.join(REPO_ROOT, relPath);
        assert.equal(fs.existsSync(abs), true, `Immutable production file missing: ${relPath}`);
      }
      const gitDiff = execFileSync(
        'git',
        ['diff', '--name-only', 'HEAD', '--', ...IMMUTABLE_PRODUCTION_FILES],
        { cwd: REPO_ROOT, encoding: 'utf8' }
      ).trim();
      assert.equal(gitDiff, '', `Immutable production files were modified:\n${gitDiff}`);
    });
  });

  // ---------------------------------------------------------------------------
  // F2: Dedicated Catalogue Route & Query Matching
  // ---------------------------------------------------------------------------
  describe('F2: Dedicated Catalogue Route & Query Matching', () => {
    it('T1-F2-01: /catalogue loads aesthetic catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, '/catalogue');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F2-01');
      });
    });

    it('T1-F2-02: /design-catalogue loads the new 12-aesthetic catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/design-catalogue`);
        const state = await assertIsCatalogueApp(page, '/design-catalogue');
        assert.equal(
          state.presentAestheticsCount,
          12,
          `/design-catalogue must serve all 12 R2 aesthetics (not legacy 10-style prototype), found ${state.presentAestheticsCount}: ${state.presentAesthetics.join(', ')}`
        );
        await assertZeroDiagnostics(page, baseUrl, 'T1-F2-02');
      });
    });

    it('T1-F2-03: /?mode=catalogue loads aesthetic catalogue via query param', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/?mode=catalogue`);
        await assertIsCatalogueApp(page, '/?mode=catalogue');
        const currentPath = await page.evaluate(() => window.location.pathname + window.location.search);
        assert.ok(currentPath.includes('mode=catalogue'), `Expected query param preserved, got ${currentPath}`);
        await assertZeroDiagnostics(page, baseUrl, 'T1-F2-03');
      });
    });

    it('T1-F2-04: Direct deep-link reload on /catalogue preserves catalogue route', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, '/catalogue pre-reload');
        await page.reload();
        await assertIsCatalogueApp(page, '/catalogue post-reload');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F2-04');
      });
    });

    it('T1-F2-05: Navigating from /catalogue back to / restores unmodified clinic site', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertIsCatalogueApp(page, '/catalogue');
        await page.goto(`${baseUrl}/`);
        await assertIsProductionClinicSite(page, '/ after /catalogue');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F2-05');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F3: R1 Existing Website Design Analysis
  // ---------------------------------------------------------------------------
  describe('F3: R1 Existing Website Design Analysis', () => {
    it('T1-F3-01: DESIGN_ANALYSIS.md exists and covers all 6 R1 problem themes', () => {
      const analysisPath = path.join(REPO_ROOT, 'DESIGN_ANALYSIS.md');
      assert.equal(fs.existsSync(analysisPath), true, 'DESIGN_ANALYSIS.md must exist at repository root');
      const content = fs.readFileSync(analysisPath, 'utf8');
      assert.ok(content.length > 500, 'DESIGN_ANALYSIS.md must be substantive');
      for (const theme of R1_PROBLEM_THEMES) {
        const matched = theme.keywords.every((re) => re.test(content));
        assert.equal(matched, true, `DESIGN_ANALYSIS.md missing coverage for R1 problem #${theme.number}: "${theme.label}"`);
      }
    });

    it('T1-F3-02: DESIGN_ANALYSIS.md grounds critique in concrete dental components', () => {
      const content = fs.readFileSync(path.join(REPO_ROOT, 'DESIGN_ANALYSIS.md'), 'utf8');
      const cited = DENTAL_COMPONENT_REFERENCES.filter((file) => content.includes(file));
      assert.ok(
        cited.length >= 6,
        `DESIGN_ANALYSIS.md should cite concrete dental components (>=6), found ${cited.length}: ${cited.join(', ')}`
      );
    });

    it('T1-F3-03: In-app R1 Audit UI is accessible from /catalogue and renders all 6 problems', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        const text = await getPageText(page);
        for (const theme of R1_PROBLEM_THEMES) {
          const matched = theme.keywords.every((re) => re.test(text));
          assert.equal(matched, true, `Audit UI missing R1 problem #${theme.number}: "${theme.label}"`);
        }
        await assertZeroDiagnostics(page, baseUrl, 'T1-F3-03');
      });
    });

    it('T1-F3-04: In-app Audit displays component-level evidence and file references', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        const text = await getPageText(page);
        const cited = DENTAL_COMPONENT_REFERENCES.filter((c) => text.includes(c) || text.includes(c.replace('.tsx', '')));
        assert.ok(cited.length >= 4, `Audit UI should cite concrete dental components (>=4), found: ${cited.join(', ')}`);
      });
    });

    it('T1-F3-05: Audit view maintains readability and zero horizontal overflow on desktop and mobile', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'audit');
        await assertNoHorizontalOverflow(page, 'Audit desktop 1440x900');
        await page.setViewport(390, 844, { mobile: true });
        await assertNoHorizontalOverflow(page, 'Audit mobile 390x844');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F4: 12-Direction Aesthetic Registry & 6-Part Design Specs
  // ---------------------------------------------------------------------------
  describe('F4: 12-Direction Aesthetic Registry & Design Specs', () => {
    it('T1-F4-01: All 12 exact R2 aesthetic names appear in Overview', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const text = await getPageText(page);
        for (const name of R2_AESTHETICS) {
          assert.ok(text.includes(name), `Overview missing exact R2 aesthetic name: "${name}"`);
        }
      });
    });

    it('T1-F4-02: Every aesthetic displays a distinct short description and personality', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const personalities = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const text = await getPageText(page);
          assert.ok(text.includes(name), `Full-Width missing aesthetic "${name}"`);
          assert.ok(/personality/i.test(text), `Full-Width missing Personality spec for "${name}"`);
          const dlText = await page.evaluate(() => {
            const dls = Array.from(document.querySelectorAll('dl'));
            return dls.map((dl) => dl.innerText).join('\n');
          });
          assert.ok(dlText.trim().length > 80, `Spec sheet too short for "${name}"`);
          personalities.add(dlText.trim());
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.equal(personalities.size, 12, 'Expected 12 unique spec sheets across all 12 aesthetics');
      });
    });

    it('T1-F4-03: Every aesthetic documents Typography and Colour Palette with hex swatches', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const spec = await getPageText(page);
          assert.ok(R3_SPEC_CATEGORIES[0].pattern.test(spec), `Missing Typography spec for ${name}`);
          assert.ok(R3_SPEC_CATEGORIES[1].pattern.test(spec), `Missing Colour Palette spec for ${name}`);
          const hexes = spec.match(/#[0-9a-fA-F]{6}\b/g) || [];
          assert.ok(hexes.length >= 3, `Expected >=3 palette hex codes for ${name}, found ${hexes.length}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F4-04: Every aesthetic documents Layout/Spacing and Navigation/Button Styling', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const spec = await getPageText(page);
          assert.ok(R3_SPEC_CATEGORIES[2].pattern.test(spec), `Missing Layout & Spacing spec for ${name}`);
          assert.ok(R3_SPEC_CATEGORIES[3].pattern.test(spec), `Missing Navigation & Button spec for ${name}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F4-05: Every aesthetic documents Card & Component Treatment', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const spec = await getPageText(page);
          assert.ok(R3_SPEC_CATEGORIES[4].pattern.test(spec), `Missing Card & Component Treatment spec for ${name}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F5: Multi-Section Preview Content Consistency
  // ---------------------------------------------------------------------------
  describe('F5: Multi-Section Preview Content Consistency', () => {
    it('T1-F5-01: All 12 previews render Navigation section with clinic identity', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const hasNav = await page.evaluate(() => {
            const root = document.querySelector('[data-aesthetic-id]') || document.querySelector('[data-preview-root]') || document.body;
            const nav = root.querySelector('nav, [data-preview-section="nav"]');
            return Boolean(nav && /Mikael Dental/i.test(root.innerText));
          });
          assert.equal(hasNav, true, `Aesthetic #${i + 1} (${R2_AESTHETICS[i]}) missing Navigation section with Mikael Dental`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F5-02: All 12 previews render Hero section with clinic positioning', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig, `Preview root not found for ${R2_AESTHETICS[i]}`);
          assert.ok(
            /2018|Paharganj|Central Delhi/i.test(sig.text),
            `Hero positioning missing 2018/Paharganj for ${R2_AESTHETICS[i]}`
          );
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F5-03: All 12 previews render Services section with real INR prices from dentalData.ts', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig, `Preview root not found for ${R2_AESTHETICS[i]}`);
          for (const price of ['₹3,500', '₹22,000', '₹38,000']) {
            assert.ok(sig.text.includes(price), `${R2_AESTHETICS[i]} missing real treatment price ${price}`);
          }
          assert.ok(/Root Canal|RCT/i.test(sig.text), `${R2_AESTHETICS[i]} missing Root Canal treatment`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F5-04: All 12 previews render Core Proof (Dr. Afreen Fatima + clinic photo + verified Google review)', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig, `Preview root not found for ${name}`);
          assert.ok(sig.text.includes(DOCTOR_PROFILE.name), `${name} missing ${DOCTOR_PROFILE.name}`);
          assert.ok(sig.text.includes('4.9'), `${name} missing 4.9 rating`);
          assert.ok(/154|150\+/.test(sig.text), `${name} missing review count (154/150+)`);
          assert.ok(
            TESTIMONIALS.some((t) => sig.text.includes(t.patientName)),
            `${name} missing a verified patient review name from dentalData.ts`
          );
          await auditImages(page, { requireClinicImages: true });
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });

    it('T1-F5-05: All 12 previews render Footer with real clinic contact and Paharganj address', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const name = R2_AESTHETICS[i];
          const ok = await page.evaluate((phone) => {
            const root = document.querySelector('[data-aesthetic-id]') || document.querySelector('[data-preview-root]') || document.body;
            const footer = root.querySelector('footer, [data-preview-section="footer"]');
            if (!footer) return false;
            const txt = footer.innerText || root.innerText;
            return /Paharganj|Babu Ram Solanki/i.test(txt) && txt.includes(phone) && /10:00\s*AM/i.test(txt);
          }, CLINIC_INFO.phoneDisplay);
          assert.equal(ok, true, `${name} footer missing Paharganj address, hours, or phone ${CLINIC_INFO.phoneDisplay}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F6: Genuine Structural & Visual Differentiation Across 12 Aesthetics
  // ---------------------------------------------------------------------------
  describe('F6: Genuine Structural & Visual Differentiation Across 12 Aesthetics', () => {
    it('T1-F6-01: Distinct color palettes across all 12 previews', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const paletteKeys = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          assert.ok(sig, `Preview signature missing for ${R2_AESTHETICS[i]}`);
          paletteKeys.add(buildPaletteKey(sig));
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.equal(paletteKeys.size, 12, `Expected 12 distinct rendered palette tuples, got ${paletteKeys.size}`);
      });
    });

    it('T1-F6-02: Distinct typography families across the 12 aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const fontFamilies = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          fontFamilies.add(`${sig.h1Font} || ${sig.bodyFont}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.ok(fontFamilies.size >= 5, `Expected diverse typography pairs (>=5 unique pairs), got ${fontFamilies.size}`);
      });
    });

    it('T1-F6-03: Distinct structural layout topologies across aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const topologies = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          const topoKey = JSON.stringify({
            grids: sig.gridNodes.map((g) => `${g.section}:${g.cols}`),
            displays: sig.layoutMetrics.map((m) => `${m.sectionAttr}:${m.display}:${m.flexDir}`),
          });
          topologies.add(topoKey);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.ok(topologies.size >= 6, `Expected genuine structural layout diversity (>=6 distinct topologies), got ${topologies.size}`);
      });
    });

    it('T1-F6-04: Distinct border-radius and border treatments across aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const btnRadii = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          btnRadii.add(`${sig.btnRadius}|${sig.cardRadius}|${sig.btnBorder}|${sig.cardBorder}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.ok(btnRadii.size >= 4, `Expected varied border/radius profiles (>=4), got ${btnRadii.size}`);
      });
    });

    it('T1-F6-05: Distinct navigation and footer structural treatments', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        const navFooterSigs = new Set();
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const sig = await captureFullWidthPreviewSignature(page);
          navFooterSigs.add(`${sig.navBg}|${sig.navBorderBottom}|${sig.footerBg}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        assert.ok(navFooterSigs.size >= 6, `Expected distinct nav/footer treatments (>=6), got ${navFooterSigs.size}`);
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F7: Interactive Overview / Browse Shell
  // ---------------------------------------------------------------------------
  describe('F7: Interactive Overview / Browse Shell', () => {
    it('T1-F7-01: Overview renders all 12 aesthetic cards simultaneously', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const count = await page.evaluate((names) => {
          const text = document.body?.innerText || '';
          return names.filter((n) => text.includes(n)).length;
        }, [...R2_AESTHETICS]);
        assert.equal(count, 12, `Expected all 12 aesthetics visible in Overview, found ${count}`);
      });
    });

    it('T1-F7-02: Each Overview entry includes name, description, preview, and action buttons', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        for (const name of [R2_AESTHETICS[0], R2_AESTHETICS[5], R2_AESTHETICS[11]]) {
          const hasControls = await page.evaluate((targetName) => {
            const h = Array.from(document.querySelectorAll('h1,h2,h3,h4,[role="heading"]')).find((el) =>
              (el.textContent || '').includes(targetName)
            );
            const card = h?.closest('article, section, li, [data-aesthetic-id]') || h?.parentElement?.parentElement;
            if (!card) return false;
            const btns = Array.from(card.querySelectorAll('button'));
            return btns.length >= 2 && card.innerText.includes('Mikael Dental');
          }, name);
          assert.equal(hasControls, true, `Overview card for "${name}" missing preview content or Inspect/Select buttons`);
        }
      });
    });

    it('T1-F7-03: Top-level mode navigation switches cleanly across all 4 modes', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'full-width');
        await switchMode(page, 'compare');
        await switchMode(page, 'audit');
        await switchMode(page, 'overview');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F7-03');
      });
    });

    it('T1-F7-04: Clicking Inspect on Japanese Minimalism opens Full-Width view for #7', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await inspectDirectionFromOverview(page, 'Japanese Minimalism');
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig && sig.text.includes('Dr. Afreen Fatima'), 'Full-Width view did not render Japanese Minimalism preview');
        const pageText = await getPageText(page);
        assert.ok(pageText.includes('Japanese Minimalism'), 'Expected Japanese Minimalism active in Full-Width');
      });
    });

    it('T1-F7-05: Selecting Editorial Minimalism in Overview updates global selection state', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        const sel = await selectDirectionInOverview(page, 'Editorial Minimalism');
        const text = await getPageText(page);
        assert.ok(
          sel.ariaPressed === 'true' || /selected/i.test(sel.buttonText) || /Selected:.*Editorial Minimalism/i.test(text),
          `Expected active selection feedback for Editorial Minimalism, got ${JSON.stringify(sel)}`
        );
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F8: Individual Full-Width Preview, Desktop/Mobile Toggle & Spec Sheet
  // ---------------------------------------------------------------------------
  describe('F8: Individual Full-Width Preview, Viewport Toggle & Spec Sheet', () => {
    it('T1-F8-01: Full-Width view renders full-size 5-section preview + spec sheet', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Swiss International / Swiss Grid');
        const sig = await captureFullWidthPreviewSignature(page);
        assert.ok(sig && sig.previewRect.width > 700, `Expected wide desktop preview frame (>700px), got ${sig?.previewRect.width}`);
        const text = await getPageText(page);
        assert.ok(/Typography/i.test(text) && /Layout/i.test(text), 'Spec sheet missing in Full-Width view');
      });
    });

    it('T1-F8-02: Prev/Next navigation cycles through all 12 aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, R2_AESTHETICS[0]);
        for (let i = 0; i < R2_AESTHETICS.length; i++) {
          const text = await getPageText(page);
          assert.ok(text.includes(R2_AESTHETICS[i]), `Expected ${R2_AESTHETICS[i]} at step ${i + 1}`);
          if (i < R2_AESTHETICS.length - 1) await stepFullWidth(page, 'next');
        }
        await stepFullWidth(page, 'prev');
        const prevText = await getPageText(page);
        assert.ok(prevText.includes(R2_AESTHETICS[10]), `Prev from #12 should land on #11 (${R2_AESTHETICS[10]})`);
      });
    });

    it('T1-F8-03: Direct aesthetic selector jumps to #8 Modernist Typography and #12 High-End SaaS', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Modernist Typography');
        assert.ok((await getPageText(page)).includes('Modernist Typography'));
        await openFullWidthFor(page, 'High-End SaaS');
        assert.ok((await getPageText(page)).includes('High-End SaaS'));
      });
    });

    it('T1-F8-04: Viewport toggle switches between Desktop and Mobile (390px) frame', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Editorial Minimalism');
        const desktopSig = await captureFullWidthPreviewSignature(page);
        assert.ok(desktopSig.previewRect.width > 650, `Expected wide desktop preview, got ${desktopSig.previewRect.width}`);

        await togglePreviewFrame(page, 'mobile');
        const mobileSig = await captureFullWidthPreviewSignature(page);
        assert.ok(
          mobileSig.previewRect.width <= 410 && mobileSig.previewRect.width >= 320,
          `Expected ~390px mobile preview frame width, got ${mobileSig.previewRect.width}`
        );

        await togglePreviewFrame(page, 'desktop');
        const restoredSig = await captureFullWidthPreviewSignature(page);
        assert.ok(restoredSig.previewRect.width > 650, `Expected restored desktop width, got ${restoredSig.previewRect.width}`);
      });
    });

    it('T1-F8-05: Spec sheet displays palette swatches and typography specs for Luxury / Premium', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Luxury / Premium');
        const text = await getPageText(page);
        assert.ok(/Cormorant|Playfair|Serif/i.test(text), 'Luxury / Premium spec sheet missing serif typography note');
        assert.ok((text.match(/#[0-9a-fA-F]{6}\b/g) || []).length >= 3, 'Luxury / Premium missing hex swatches');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F9: Side-by-Side 2-Up Comparison Mode
  // ---------------------------------------------------------------------------
  describe('F9: Side-by-Side 2-Up Comparison Mode', () => {
    it('T1-F9-01: Compare mode renders 2 side-by-side preview panes on desktop', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        const panes = await page.evaluate(() => {
          const previews = Array.from(document.querySelectorAll('[data-aesthetic-id], [data-preview-root]'));
          return previews.map((p) => {
            const r = p.getBoundingClientRect();
            return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width) };
          });
        });
        assert.ok(panes.length >= 2, `Expected 2 preview panes in Compare mode, found ${panes.length}`);
        assert.ok(Math.abs(panes[0].left - panes[1].left) > 200, `Expected side-by-side horizontal placement, got ${JSON.stringify(panes)}`);
      });
    });

    it('T1-F9-02: Left and Right selectors expose all 12 R2 aesthetics', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        const sel = await setCompareSelections(page, R2_AESTHETICS[0], R2_AESTHETICS[1]);
        for (const name of R2_AESTHETICS) {
          assert.ok(sel.leftOptions.some((o) => o.includes(name)), `Left compare selector missing ${name}`);
          assert.ok(sel.rightOptions.some((o) => o.includes(name)), `Right compare selector missing ${name}`);
        }
      });
    });

    it('T1-F9-03: Changing Left selector updates only Left preview & spec', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, 'Swiss International / Swiss Grid', 'Editorial Minimalism');
        await setCompareSelections(page, 'Brutalist / Neo-Brutalist', null);
        const text = await getPageText(page);
        assert.ok(text.includes('Brutalist / Neo-Brutalist'), 'Left pane did not update to Brutalist / Neo-Brutalist');
        assert.ok(text.includes('Editorial Minimalism'), 'Right pane should remain Editorial Minimalism');
      });
    });

    it('T1-F9-04: Changing Right selector updates only Right preview & spec', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        await setCompareSelections(page, 'Brutalist / Neo-Brutalist', 'High-End SaaS');
        const text = await getPageText(page);
        assert.ok(text.includes('Brutalist / Neo-Brutalist'), 'Left pane should stay Brutalist / Neo-Brutalist');
        assert.ok(text.includes('High-End SaaS'), 'Right pane did not update to High-End SaaS');
      });
    });

    it('T1-F9-05: Compare mode displays aligned design specification rows', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'compare');
        const text = await getPageText(page);
        for (const cat of R3_SPEC_CATEGORIES) {
          assert.ok(cat.pattern.test(text), `Compare mode missing aligned spec row matching ${cat.pattern}`);
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F10: Direction Selection & Copy / Export Summary (Markdown & JSON)
  // ---------------------------------------------------------------------------
  describe('F10: Direction Selection & Copy / Export Summary', () => {
    it('T1-F10-01: Selecting a direction enables export summary modal', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Editorial Minimalism');
        await openExportModal(page);
        const dlgText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
        assert.ok(dlgText.includes('Editorial Minimalism'), 'Export dialog missing selected direction Editorial Minimalism');
        await closeExportModal(page, 'button');
      });
    });

    it('T1-F10-02: Copy Summary copies Markdown brief to clipboard with visible feedback', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.installClipboardSpy();
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Editorial Minimalism');
        await openExportModal(page);
        await clickCopyInExport(page);
        const calls = await page.getClipboardCalls();
        assert.ok(calls.length >= 1, 'Expected clipboard.writeText to be called');
        const copied = calls.at(-1);
        assert.ok(copied.includes('Editorial Minimalism'), 'Copied Markdown missing direction name');
        assert.ok(/typography/i.test(copied) && /palette|colour|color/i.test(copied), 'Copied Markdown missing spec sections');
        const dlgText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '');
        assert.ok(/copied/i.test(dlgText), 'Expected visible "Copied" confirmation in UI');
      });
    });

    it('T1-F10-03: Download .md exports valid Markdown summary file', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Luxury / Premium');
        await openExportModal(page);
        const dl = await downloadFromExport(page, 'markdown');
        assert.ok(dl.filename.endsWith('.md'), `Expected .md download filename, got ${dl.filename}`);
        assert.ok(dl.text.includes('#'), 'Downloaded Markdown should contain headings');
        assert.ok(dl.text.includes('Luxury / Premium'), 'Downloaded Markdown missing direction name');
        for (const cat of R3_SPEC_CATEGORIES) {
          assert.ok(cat.pattern.test(dl.text), `Downloaded Markdown missing spec category ${cat.key}`);
        }
      });
    });

    it('T1-F10-04: Download .json exports valid structured JSON file', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Modernist Typography');
        await openExportModal(page);
        const dl = await downloadFromExport(page, 'json');
        assert.ok(dl.filename.endsWith('.json'), `Expected .json download filename, got ${dl.filename}`);
        const parsed = JSON.parse(dl.text);
        const serialized = JSON.stringify(parsed);
        assert.ok(serialized.includes('Modernist Typography'), 'Exported JSON missing Modernist Typography');
        assert.ok(serialized.includes('Mikael Dental'), 'Exported JSON missing clinic metadata');
      });
    });

    it('T1-F10-05: Changing selected direction updates export payload dynamically', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.installClipboardSpy();
        await page.goto(`${baseUrl}/catalogue`);
        await selectDirectionInOverview(page, 'Swiss International / Swiss Grid');
        await openExportModal(page);
        await clickCopyInExport(page);
        await closeExportModal(page, 'button');

        await selectDirectionInOverview(page, 'Luxury / Premium');
        await openExportModal(page);
        await clickCopyInExport(page);
        const calls = await page.getClipboardCalls();
        assert.ok(calls.length >= 2);
        assert.ok(calls[0].includes('Swiss International / Swiss Grid'));
        assert.ok(calls.at(-1).includes('Luxury / Premium'));
        assert.equal(calls.at(-1).includes('Swiss International / Swiss Grid'), false, 'Stale direction leaked into updated export');
      });
    });
  });

  // ---------------------------------------------------------------------------
  // F11: Production Build, Typecheck & Responsive Browser Health
  // ---------------------------------------------------------------------------
  describe('F11: Production Build, Typecheck & Responsive Browser Health', () => {
    it('T1-F11-01: npm run typecheck passes with zero errors', async () => {
      const res = await runNpmCommand(['run', 'typecheck']);
      assert.equal(res.code, 0, `typecheck failed:\n${res.stdout}\n${res.stderr}`);
    });

    it('T1-F11-02: npm run build succeeds and emits dist/index.html + assets', async () => {
      const res = await runNpmCommand(['run', 'build']);
      assert.equal(res.code, 0, `build failed:\n${res.stdout}\n${res.stderr}`);
      assert.equal(fs.existsSync(path.join(REPO_ROOT, 'dist', 'index.html')), true);
      const assetFiles = fs.readdirSync(path.join(REPO_ROOT, 'dist', 'assets'));
      assert.ok(assetFiles.some((f) => f.endsWith('.js')), 'dist/assets missing JS bundle');
      assert.ok(assetFiles.some((f) => f.endsWith('.css')), 'dist/assets missing CSS bundle');
    });

    it('T1-F11-03: Zero console/page errors on /catalogue desktop', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await switchMode(page, 'full-width');
        await switchMode(page, 'compare');
        await switchMode(page, 'audit');
        await assertZeroDiagnostics(page, baseUrl, 'T1-F11-03');
      });
    });

    it('T1-F11-04: Zero horizontal overflow on /catalogue across desktop (1440x900) and mobile (390x844)', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/catalogue`);
        await assertNoHorizontalOverflow(page, 'Desktop Overview');
        await switchMode(page, 'full-width');
        await assertNoHorizontalOverflow(page, 'Desktop Full-Width');
        await switchMode(page, 'compare');
        await assertNoHorizontalOverflow(page, 'Desktop Compare');

        await page.setViewport(390, 844, { mobile: true });
        await switchMode(page, 'overview');
        await assertNoHorizontalOverflow(page, 'Mobile Overview');
        await switchMode(page, 'full-width');
        await assertNoHorizontalOverflow(page, 'Mobile Full-Width');
        await switchMode(page, 'compare');
        await assertNoHorizontalOverflow(page, 'Mobile Compare');
      });
    });

    it('T1-F11-05: All rendered images load cleanly with valid intrinsic dimensions on / and /catalogue', async () => {
      await withPage({ width: 1440, height: 900 }, async (page) => {
        await page.goto(`${baseUrl}/`);
        await auditImages(page, { requireClinicImages: true });
        await page.goto(`${baseUrl}/catalogue`);
        await openFullWidthFor(page, 'Swiss International / Swiss Grid');
        await auditImages(page, { requireClinicImages: true });
      });
    });
  });
});

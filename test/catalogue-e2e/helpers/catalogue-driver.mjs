import assert from 'node:assert/strict';
import { R2_AESTHETICS } from './clinic-ground-truth.mjs';

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function assertZeroDiagnostics(page, baseUrl, contextLabel = '') {
  const diag = page.getDiagnostics(baseUrl);
  assert.equal(
    diag.pageErrors.length,
    0,
    `${contextLabel}: expected 0 uncaught page errors, got: ${JSON.stringify(diag.pageErrors)}`
  );
  assert.equal(
    diag.consoleErrors.length,
    0,
    `${contextLabel}: expected 0 console.error calls, got: ${JSON.stringify(diag.consoleErrors)}`
  );
  assert.equal(
    diag.sameOriginHttpErrors.length,
    0,
    `${contextLabel}: expected 0 same-origin HTTP >=400 responses, got: ${JSON.stringify(diag.sameOriginHttpErrors)}`
  );
}

export async function getPageText(page) {
  return (await page.evaluate(() => document.body?.innerText || '')) || '';
}

export async function assertIsProductionClinicSite(page, label = '/') {
  const state = await page.evaluate((aesthetics) => {
    const text = document.body?.innerText || '';
    const hasDentalHero = /Anxiety-free dentistry/i.test(text);
    const hasDrAfreen = /Dr\.\s*Afreen Fatima/i.test(text);
    const hasScheduleCta = /Schedule Consultation/i.test(text);
    const hasRating = /4\.9/.test(text);
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const foundCatalogueNames = aesthetics.filter((name) => text.includes(name));
    const hasCatalogueTabs = Array.from(document.querySelectorAll('[role="tab"], button')).some((el) =>
      /^(Overview|Browse|Full-Width|Compare|Audit|Design Analysis)$/i.test((el.textContent || '').trim())
    );
    return {
      hasDentalHero,
      hasDrAfreen,
      hasScheduleCta,
      hasRating,
      bodyBg,
      foundCatalogueNames,
      hasCatalogueTabs,
    };
  }, [...R2_AESTHETICS]);

  assert.equal(state.hasDentalHero, true, `${label}: expected production dental hero text`);
  assert.equal(state.hasDrAfreen, true, `${label}: expected Dr. Afreen Fatima on clinic site`);
  assert.equal(state.hasScheduleCta, true, `${label}: expected Schedule Consultation CTA`);
  assert.equal(state.hasRating, true, `${label}: expected 4.9 rating on clinic site`);
  assert.equal(state.foundCatalogueNames.length, 0, `${label}: unexpected catalogue aesthetic names on clinic site: ${state.foundCatalogueNames.join(', ')}`);
  assert.equal(state.hasCatalogueTabs, false, `${label}: unexpected catalogue mode tabs on clinic site`);
}

export async function assertIsCatalogueApp(page, label = '/catalogue') {
  const state = await page.evaluate((aesthetics) => {
    const text = document.body?.innerText || '';
    const hasProductionRootHero = /Anxiety-free dentistry,\s*practiced with gentle precision\./i.test(text);
    const presentAesthetics = aesthetics.filter((name) => text.includes(name));
    const tabOrModeButtons = Array.from(document.querySelectorAll('[role="tab"], button')).map((el) =>
      (el.textContent || '').trim()
    );
    return {
      hasProductionRootHero,
      presentAestheticsCount: presentAesthetics.length,
      presentAesthetics,
      tabOrModeButtons,
      textLen: text.trim().length,
    };
  }, [...R2_AESTHETICS]);

  assert.ok(state.textLen > 100, `${label}: catalogue rendered empty or minimal content`);
  assert.equal(
    state.hasProductionRootHero,
    false,
    `${label}: production clinic hero should not render as root page on catalogue route`
  );
  assert.ok(
    state.presentAestheticsCount >= 1 || state.tabOrModeButtons.some((t) => /full-width|compare|audit|analysis|browse|overview/i.test(t)),
    `${label}: expected catalogue UI controls or aesthetic names, got buttons=${JSON.stringify(state.tabOrModeButtons)}`
  );
  return state;
}

export async function switchMode(page, mode) {
  const patterns = {
    overview: /^(overview|browse|all\s*12|grid|specimen\s*index)/i,
    'full-width': /^(full[-\s]?width|inspect|single|stage)/i,
    compare: /^(compare|side[-\s]?by[-\s]?side|2[-\s]?up|comparison)/i,
    audit: /^(audit|r1\b.*(audit|analysis)|design\s*analysis|existing\s*site|site\s*audit)/i,
  };
  const regex = patterns[mode];
  if (!regex) throw new Error(`Unknown catalogue mode: ${mode}`);

  const clicked = await page.evaluate((regexSource, regexFlags) => {
    const re = new RegExp(regexSource, regexFlags);
    const candidates = Array.from(
      document.querySelectorAll('[role="tab"], nav button, header button, button')
    );
    const match = candidates.find((el) => {
      const label = (el.getAttribute('aria-label') || el.textContent || '').trim();
      return re.test(label) && el.offsetParent !== null;
    });
    if (!match) return { found: false, available: candidates.map((c) => (c.textContent || '').trim()).filter(Boolean) };
    match.click();
    return {
      found: true,
      label: (match.textContent || '').trim(),
      ariaSelected: match.getAttribute('aria-selected'),
    };
  }, regex.source, regex.flags);

  assert.equal(
    clicked.found,
    true,
    `Could not find mode switch button/tab for "${mode}". Available controls: ${JSON.stringify(clicked.available?.slice(0, 25))}`
  );
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return clicked;
}

export async function inspectDirectionFromOverview(page, directionName) {
  const res = await page.evaluate((name) => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, [role="heading"]'));
    const h = headings.find((el) => (el.textContent || '').trim() === name || (el.textContent || '').includes(name));
    if (!h) return { ok: false, reason: `Heading for "${name}" not found in Overview` };

    let card = h.closest('article, section, li, [data-aesthetic-id]');
    if (!card) {
      let cur = h.parentElement;
      while (cur && cur !== document.body) {
        if (cur.querySelectorAll('button').length >= 1 && !cur.textContent?.includes('Swiss International / Swiss Grid' === name ? 'High-End SaaS' : 'Swiss International / Swiss Grid')) {
          card = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }
    if (!card) return { ok: false, reason: `Card container for "${name}" not found` };

    const btn = Array.from(card.querySelectorAll('button, a')).find((b) =>
      /inspect|full[-\s]?width|view|preview|open/i.test((b.getAttribute('aria-label') || b.textContent || '').trim())
    );
    if (!btn) return { ok: false, reason: `Inspect/Full-Width button not found inside card for "${name}"` };
    btn.click();
    return { ok: true, buttonText: (btn.textContent || '').trim() };
  }, directionName);

  assert.equal(res.ok, true, res.reason || `Failed to inspect ${directionName}`);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

export async function selectDirectionInOverview(page, directionName) {
  const res = await page.evaluate((name) => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, [role="heading"]'));
    const h = headings.find((el) => (el.textContent || '').trim() === name || (el.textContent || '').includes(name));
    if (!h) return { ok: false, reason: `Heading for "${name}" not found in Overview` };

    let card = h.closest('article, section, li, [data-aesthetic-id]');
    if (!card) {
      let cur = h.parentElement;
      while (cur && cur !== document.body) {
        if (cur.querySelectorAll('button').length >= 1 && !cur.textContent?.includes(name === 'High-End SaaS' ? 'Swiss International / Swiss Grid' : 'High-End SaaS')) {
          card = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }
    if (!card) return { ok: false, reason: `Card container for "${name}" not found` };

    const btn = Array.from(card.querySelectorAll('button')).find((b) =>
      /select|choose|selected|active/i.test((b.getAttribute('aria-label') || b.textContent || '').trim())
    );
    if (!btn) return { ok: false, reason: `Select button not found inside card for "${name}"` };
    btn.click();
    return {
      ok: true,
      buttonText: (btn.textContent || '').trim(),
      ariaPressed: btn.getAttribute('aria-pressed'),
    };
  }, directionName);

  assert.equal(res.ok, true, res.reason || `Failed to select ${directionName}`);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return res;
}

export async function openFullWidthFor(page, directionName) {
  // Try switching to full-width mode, or if already in overview, click inspect on the card
  const inOverview = await page.evaluate((allNames) => {
    const text = document.body?.innerText || '';
    const found = allNames.filter((n) => text.includes(n));
    return found.length >= 12;
  }, [...R2_AESTHETICS]);

  if (inOverview) {
    try {
      await inspectDirectionFromOverview(page, directionName);
      return;
    } catch {
      // Fallback to mode tab + selector
    }
  }

  await switchMode(page, 'full-width');
  const jumped = await page.evaluate((name) => {
    // 1. Check select dropdown if present
    const selects = Array.from(document.querySelectorAll('select'));
    for (const sel of selects) {
      const opt = Array.from(sel.options).find((o) => o.text.includes(name));
      if (opt) {
        const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
        setter.call(sel, opt.value);
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return { ok: true, via: 'select' };
      }
    }
    // 2. Check pill/button matching aesthetic name
    const btns = Array.from(document.querySelectorAll('button'));
    const btn = btns.find((b) => {
      const txt = (b.getAttribute('aria-label') || b.textContent || '').trim();
      return txt === name || txt.includes(name);
    });
    if (btn) {
      btn.click();
      return { ok: true, via: 'button' };
    }
    return { ok: false };
  }, directionName);

  if (!jumped.ok) {
    // Fallback: step via Next up to 12 times until heading matches
    for (let i = 0; i < 12; i++) {
      const matches = await page.evaluate((name) => {
        const hs = Array.from(document.querySelectorAll('h1, h2, h3, [role="heading"]'));
        return hs.some((h) => (h.textContent || '').includes(name));
      }, directionName);
      if (matches) return;
      await stepFullWidth(page, 'next');
    }
    throw new Error(`Could not navigate to "${directionName}" in Full-Width mode`);
  }
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

export async function stepFullWidth(page, dir) {
  const re = dir === 'prev' ? /\bprev(ious)?\b|←|‹/i : /\bnext\b|→|›/i;
  const res = await page.evaluate((src, flags) => {
    const r = new RegExp(src, flags);
    const btns = Array.from(document.querySelectorAll('button'));
    const target = btns.find((b) => r.test((b.getAttribute('aria-label') || b.textContent || '').trim()) && b.offsetParent !== null);
    if (!target) return { ok: false, disabled: false };
    const disabled = target.disabled || target.getAttribute('aria-disabled') === 'true';
    if (!disabled) target.click();
    return { ok: true, disabled, text: (target.textContent || '').trim() };
  }, re.source, re.flags);

  assert.equal(res.ok, true, `Could not find ${dir} navigation button in Full-Width mode`);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return res;
}

export async function togglePreviewFrame(page, frameType) {
  const re = frameType === 'mobile' ? /\bmobile\b|390/i : /\bdesktop\b|full\s*frame/i;
  const res = await page.evaluate((src, flags) => {
    const r = new RegExp(src, flags);
    const btns = Array.from(document.querySelectorAll('button'));
    const target = btns.find((b) => r.test((b.getAttribute('aria-label') || b.textContent || '').trim()) && b.offsetParent !== null);
    if (!target) return { ok: false };
    target.click();
    return {
      ok: true,
      label: (target.textContent || '').trim(),
      ariaPressed: target.getAttribute('aria-pressed'),
    };
  }, re.source, re.flags);

  assert.equal(res.ok, true, `Could not find "${frameType}" viewport frame toggle button`);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return res;
}

export async function selectActiveDirectionInFullWidth(page) {
  const res = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const target = btns.find((b) =>
      /select\s*(this|direction|aesthetic)?|choose|selected/i.test((b.getAttribute('aria-label') || b.textContent || '').trim()) &&
      b.offsetParent !== null &&
      !/select\s*all/i.test(b.textContent || '')
    );
    if (!target) return { ok: false };
    target.click();
    return {
      ok: true,
      label: (target.textContent || '').trim(),
      ariaPressed: target.getAttribute('aria-pressed'),
    };
  });
  assert.equal(res.ok, true, 'Could not find Select direction button in Full-Width mode');
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return res;
}

export async function setCompareSelections(page, leftName, rightName) {
  const res = await page.evaluate((lName, rName) => {
    const selects = Array.from(document.querySelectorAll('select')).filter((s) => s.offsetParent !== null);
    if (selects.length < 2) {
      return { ok: false, reason: `Expected at least 2 visible <select> dropdowns in Compare mode, found ${selects.length}` };
    }
    const findSelectByLabel = (pattern) =>
      selects.find((s) => {
        const label = s.getAttribute('aria-label') || s.id || '';
        const associated = s.id ? document.querySelector(`label[for="${s.id}"]`)?.textContent || '' : '';
        const parentText = s.closest('label, div')?.textContent || '';
        return pattern.test(label) || pattern.test(associated) || pattern.test(parentText);
      });

    const leftSel = findSelectByLabel(/left|first|primary|direction\s*a|1/i) || selects[0];
    const rightSel = findSelectByLabel(/right|second|compare|direction\s*b|2/i) || selects.find((s) => s !== leftSel) || selects[1];

    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
    const setOpt = (sel, targetName) => {
      const opt = Array.from(sel.options).find((o) => o.text.includes(targetName) || o.value.includes(targetName));
      if (!opt) return null;
      setter.call(sel, opt.value);
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      return opt.text;
    };

    const leftOptions = Array.from(leftSel.options).map((o) => o.text.trim());
    const rightOptions = Array.from(rightSel.options).map((o) => o.text.trim());
    const leftSet = lName ? setOpt(leftSel, lName) : leftSel.options[leftSel.selectedIndex]?.text;
    const rightSet = rName ? setOpt(rightSel, rName) : rightSel.options[rightSel.selectedIndex]?.text;

    if (lName && !leftSet) return { ok: false, reason: `Left option "${lName}" not found in ${JSON.stringify(leftOptions)}` };
    if (rName && !rightSet) return { ok: false, reason: `Right option "${rName}" not found in ${JSON.stringify(rightOptions)}` };

    return { ok: true, leftSet, rightSet, leftOptions, rightOptions };
  }, leftName, rightName);

  assert.equal(res.ok, true, res.reason || 'Failed to set Compare selections');
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return res;
}

export async function openExportModal(page) {
  const res = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const trigger = btns.find((b) =>
      /export|copy\s*(brief|summary|direction)|summary/i.test((b.getAttribute('aria-label') || b.textContent || '').trim()) &&
      b.offsetParent !== null
    );
    if (!trigger) return { ok: false, buttons: btns.map((b) => (b.textContent || '').trim()) };
    trigger.click();
    return { ok: true, triggerText: (trigger.textContent || '').trim() };
  });
  assert.equal(res.ok, true, `Could not find Export/Summary trigger button. Buttons: ${JSON.stringify(res.buttons)}`);
  await page.waitFor(
    () => Boolean(document.querySelector('[role="dialog"]')),
    { timeoutMs: 5000, label: 'Export summary dialog' }
  );
  return res;
}

export async function clickCopyInExport(page) {
  const res = await page.evaluate(() => {
    const scope = document.querySelector('[role="dialog"]') || document.body;
    const btn = Array.from(scope.querySelectorAll('button')).find((b) =>
      /copy/i.test((b.getAttribute('aria-label') || b.textContent || '').trim())
    );
    if (!btn) return { ok: false };
    btn.click();
    return { ok: true, text: (btn.textContent || '').trim() };
  });
  assert.equal(res.ok, true, 'Copy button not found in Export dialog');
  await page.evaluate(() => new Promise((r) => setTimeout(r, 120)));
  return res;
}

export async function downloadFromExport(page, format) {
  const re = format === 'json' ? /json|\.json/i : /markdown|\.md/i;
  return await page.waitForDownload(async () => {
    const res = await page.evaluate((src, flags) => {
      const r = new RegExp(src, flags);
      const scope = document.querySelector('[role="dialog"]') || document.body;
      const btn = Array.from(scope.querySelectorAll('button, a')).find((b) =>
        r.test((b.getAttribute('aria-label') || b.textContent || '').trim()) &&
        !/copy/i.test(b.textContent || '')
      );
      if (!btn) return { ok: false };
      btn.click();
      return { ok: true, text: (btn.textContent || '').trim() };
    }, re.source, re.flags);
    assert.equal(res.ok, true, `Download ${format} button not found in Export dialog`);
  });
}

export async function closeExportModal(page, via = 'button') {
  if (via === 'escape') {
    await page.pressKey('Escape');
  } else {
    const closed = await page.evaluate(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return false;
      const btn = Array.from(dlg.querySelectorAll('button')).find((b) =>
        /close|dismiss|done|cancel|×/i.test((b.getAttribute('aria-label') || b.textContent || '').trim())
      );
      if (!btn) return false;
      btn.click();
      return true;
    });
    assert.equal(closed, true, 'Close button not found inside Export dialog');
  }
  await page.waitFor(() => !document.querySelector('[role="dialog"]'), {
    timeoutMs: 5000,
    label: 'Export dialog close',
  });
}

export async function measureOverflow(page) {
  return await page.evaluate(() => {
    const doc = document.documentElement;
    const viewportWidth = window.innerWidth;
    const docOverflow = doc.scrollWidth > doc.clientWidth + 1;

    // Check containers & sections so body { overflow-x: hidden } cannot mask internal clipping
    const offendingContainers = [];
    const candidates = Array.from(
      document.querySelectorAll('main, [role="main"], [role="tabpanel"], [role="dialog"], section, [data-aesthetic-id], [data-preview-root]')
    );
    for (const el of candidates) {
      if (el.offsetParent === null) continue;
      const style = getComputedStyle(el);
      // Skip deliberately transformed thumbnail wrappers if overflow is hidden for scaling
      if (style.transform && style.transform !== 'none') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) continue;
      if (el.scrollWidth > el.clientWidth + 2 && style.overflowX !== 'auto' && style.overflowX !== 'scroll') {
        offendingContainers.push({
          tag: el.tagName,
          id: el.id || '',
          role: el.getAttribute('role') || '',
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
        });
      }
      if (rect.right > viewportWidth + 2 || rect.left < -2) {
        offendingContainers.push({
          tag: el.tagName,
          id: el.id || '',
          rectLeft: Math.round(rect.left),
          rectRight: Math.round(rect.right),
          viewportWidth,
        });
      }
    }

    return {
      viewportWidth,
      docClientWidth: doc.clientWidth,
      docScrollWidth: doc.scrollWidth,
      docOverflow,
      offendingContainers: offendingContainers.slice(0, 10),
    };
  });
}

export async function assertNoHorizontalOverflow(page, label = '') {
  const m = await measureOverflow(page);
  assert.equal(
    m.docOverflow,
    false,
    `${label}: horizontal document overflow detected (scrollWidth=${m.docScrollWidth} > clientWidth=${m.docClientWidth})`
  );
  assert.equal(
    m.offendingContainers.length,
    0,
    `${label}: container horizontal overflow detected: ${JSON.stringify(m.offendingContainers)}`
  );
}

export async function auditImages(page, { requireClinicImages = false } = {}) {
  // Force eager evaluation of lazy images inside viewport/scroll so browser fetches them
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    for (const img of imgs) {
      if (img.loading === 'lazy') img.loading = 'eager';
    }
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                const t = setTimeout(resolve, 4000);
                img.addEventListener('load', () => { clearTimeout(t); resolve(); }, { once: true });
                img.addEventListener('error', () => { clearTimeout(t); resolve(); }, { once: true });
              })
      )
    );
  });

  const report = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map((img) => ({
      src: img.getAttribute('src') || '',
      alt: img.getAttribute('alt') || '',
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      visible: img.offsetParent !== null || img.getBoundingClientRect().width > 0,
    }));
  });

  const localBroken = report.filter(
    (i) => (i.src.startsWith('/') || i.src.includes('127.0.0.1')) && (!i.complete || i.naturalWidth === 0)
  );
  assert.equal(
    localBroken.length,
    0,
    `Broken local images detected: ${JSON.stringify(localBroken)}`
  );

  if (requireClinicImages) {
    const clinicImgs = report.filter((i) => i.src.includes('/clinic/'));
    assert.ok(clinicImgs.length >= 1, 'Expected at least one /clinic/ image rendered');
    for (const ci of clinicImgs) {
      assert.ok(ci.complete && ci.naturalWidth > 0, `Clinic image failed to load: ${JSON.stringify(ci)}`);
    }
  }
  return report;
}

export async function captureFullWidthPreviewSignature(page) {
  return await page.evaluate(() => {
    // Locate the primary preview container in Full-Width mode
    const previewRoot =
      document.querySelector('[data-aesthetic-id]') ||
      document.querySelector('[data-preview-root]') ||
      Array.from(document.querySelectorAll('main section, main article, main > div')).find((el) => {
        const txt = el.textContent || '';
        return txt.includes('Mikael Dental') && txt.includes('Dr. Afreen Fatima') && txt.includes('₹3,500');
      });

    if (!previewRoot) return null;

    const nav = previewRoot.querySelector('nav') || previewRoot.querySelector('header');
    const h1 = previewRoot.querySelector('h1') || previewRoot.querySelector('h2');
    const footer = previewRoot.querySelector('footer');
    const sections = Array.from(previewRoot.querySelectorAll('section, [data-preview-section]'));
    const cards = Array.from(
      previewRoot.querySelectorAll('article, [data-preview-section="services"] > div > *, [data-preview-section="services"] li')
    );

    const rootStyle = getComputedStyle(previewRoot);
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(previewRoot.querySelector('p') || previewRoot);
    const navStyle = nav ? getComputedStyle(nav) : null;
    const footerStyle = footer ? getComputedStyle(footer) : null;
    const btn = previewRoot.querySelector('button, a[href]');
    const btnStyle = btn ? getComputedStyle(btn) : null;
    const cardSample = cards[0] ? getComputedStyle(cards[0]) : null;

    // Collect grid/flex layout descriptors across preview children
    const layoutMetrics = [];
    for (const s of [previewRoot, ...sections].slice(0, 8)) {
      const st = getComputedStyle(s);
      const rect = s.getBoundingClientRect();
      layoutMetrics.push({
        tag: s.tagName,
        sectionAttr: s.getAttribute('data-preview-section') || '',
        display: st.display,
        gridCols: st.gridTemplateColumns,
        flexDir: st.flexDirection,
        bg: st.backgroundColor,
        borderRadius: st.borderRadius,
        borderWidth: st.borderTopWidth,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      });
    }

    // Check child grids inside sections too
    const gridNodes = Array.from(previewRoot.querySelectorAll('*'))
      .filter((el) => {
        const d = getComputedStyle(el).display;
        return d === 'grid' || d === 'inline-grid';
      })
      .map((el) => ({
        section: el.closest('[data-preview-section]')?.getAttribute('data-preview-section') || el.tagName,
        cols: getComputedStyle(el).gridTemplateColumns,
        gap: getComputedStyle(el).gap,
      }));

    return {
      previewRect: {
        width: Math.round(previewRoot.getBoundingClientRect().width),
        height: Math.round(previewRoot.getBoundingClientRect().height),
      },
      rootBg: rootStyle.backgroundColor,
      rootColor: rootStyle.color,
      rootFont: rootStyle.fontFamily,
      h1Font: h1Style?.fontFamily || '',
      h1Size: h1Style?.fontSize || '',
      h1Color: h1Style?.color || '',
      bodyFont: bodyStyle.fontFamily,
      navBg: navStyle?.backgroundColor || '',
      navBorderBottom: navStyle?.borderBottomWidth || '',
      footerBg: footerStyle?.backgroundColor || '',
      btnBg: btnStyle?.backgroundColor || '',
      btnRadius: btnStyle?.borderRadius || '',
      btnBorder: btnStyle?.borderTopWidth || '',
      cardRadius: cardSample?.borderRadius || '',
      cardBorder: cardSample?.borderTopWidth || '',
      cardBg: cardSample?.backgroundColor || '',
      cardShadow: cardSample?.boxShadow || '',
      layoutMetrics,
      gridNodes,
      text: previewRoot.innerText || '',
    };
  });
}

export function normalizeHex(s) {
  return String(s || '').trim().toLowerCase();
}

export function buildPaletteKey(sig) {
  return [sig.rootBg, sig.rootColor, sig.navBg, sig.footerBg, sig.btnBg, sig.cardBg].join('|');
}

export { escapeRegExp };

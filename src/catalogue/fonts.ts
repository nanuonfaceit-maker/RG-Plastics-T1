export const CATALOGUE_FONT_LINK_ID = 'mikael-catalogue-fonts';

export const CATALOGUE_GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?' +
  [
    'family=Archivo+Black',
    'family=Barlow+Condensed:wght@500;600;700',
    'family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600',
    'family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400',
    'family=IBM+Plex+Mono:wght@400;500;600',
    'family=Instrument+Serif:ital@0;1',
    'family=Inter:wght@400;500;600;700',
    'family=Space+Grotesk:wght@400;500;600;700',
    'family=Space+Mono:ital,wght@0,400;0,700;1,400',
    'family=Syne:wght@500;600;700;800',
  ].join('&') +
  '&display=swap';

const PRECONNECT_HINTS: ReadonlyArray<{ href: string; crossOrigin?: string }> = [
  { href: 'https://fonts.googleapis.com' },
  { href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
];

export function ensureCatalogueFonts(doc?: Document): void {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!targetDoc || !targetDoc.head) {
    return;
  }

  for (const hint of PRECONNECT_HINTS) {
    if (!targetDoc.head.querySelector(`link[rel="preconnect"][href="${hint.href}"]`)) {
      const preconnect = targetDoc.createElement('link');
      preconnect.rel = 'preconnect';
      preconnect.href = hint.href;
      if (hint.crossOrigin) {
        preconnect.crossOrigin = hint.crossOrigin;
      }
      targetDoc.head.appendChild(preconnect);
    }
  }

  if (targetDoc.getElementById(CATALOGUE_FONT_LINK_ID)) {
    return;
  }

  const stylesheet = targetDoc.createElement('link');
  stylesheet.id = CATALOGUE_FONT_LINK_ID;
  stylesheet.rel = 'stylesheet';
  stylesheet.href = CATALOGUE_GOOGLE_FONTS_URL;
  targetDoc.head.appendChild(stylesheet);
}

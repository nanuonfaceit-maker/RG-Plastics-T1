export interface LocationLike {
  pathname: string;
  search: string;
}

const CATALOGUE_PATHS = new Set<string>(['/catalogue', '/design-catalogue']);

export function isCatalogueRoute(loc: LocationLike): boolean {
  const normalizedPath = (loc.pathname ?? '').trim().replace(/\/+$/, '');
  if (CATALOGUE_PATHS.has(normalizedPath)) {
    return true;
  }

  const params = new URLSearchParams(loc.search ?? '');
  return params.get('mode') === 'catalogue';
}

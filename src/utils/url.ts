const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

/**
 * Prefix an internal absolute path with Astro's configured base URL.
 * Works seamlessly both on GitHub Pages (/Kagaz/...) and Cloudflare Pages (/...).
 */
export function url(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }
  return `${normalizedBase}${clean}`;
}

// Helpers for building media URLs with optional production proxying
// Contract:
// - Input: a direct media URL (http/https)
// - Output: same URL in dev; in production, route through our Edge proxy to avoid CORS and add Range support
// - Never double-proxy: if url already starts with /api/media-proxy, return as-is

export function mediaUrl(url: string | undefined | null): string {
  if (!url) return '';
  // If already proxied or is a data/blob URL, leave unchanged
  if (url.startsWith('/api/media-proxy') || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  // Local public assets don't need proxying
  if (/^(\.|\/)/.test(url)) return url;

  // For any external http(s) URL, route through our proxy to add CORS and Range support
  const proxied = `/api/media-proxy?url=${encodeURIComponent(url)}`;
  return proxied;
}

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const target = url.searchParams.get('url');
  if (!target) {
    return new Response('Missing url parameter', { status: 400 });
  }
  try {
    // Forward range to support seeking; pass through a few safe headers
    const upstream = await fetch(target, {
      headers: {
        ...(req.headers.get('range') ? { range: req.headers.get('range') as string } : {}),
        accept: req.headers.get('accept') || '*/*',
        'user-agent': req.headers.get('user-agent') || 'exideus-proxy',
      },
      redirect: 'follow',
    });

    const headers = new Headers(upstream.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    // Prevent edge caching issues while allowing browser caching
    if (!headers.has('Cache-Control')) {
      headers.set('Cache-Control', 'public, max-age=60');
    }

    return new Response(upstream.body, {
      status: upstream.status,
      headers,
    });
  } catch (e) {
    return new Response('Proxy fetch failed', { status: 502 });
  }
}

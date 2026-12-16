/**
 * Cloudflare Pages middleware: block indexing on *.pages.dev preview hosts.
 * Production custom domain (longfu88asia.com) is unchanged.
 */
export async function onRequest(context) {
  const response = await context.next();
  const host = new URL(context.request.url).hostname;
  if (!host.endsWith('.pages.dev')) {
    return response;
  }
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
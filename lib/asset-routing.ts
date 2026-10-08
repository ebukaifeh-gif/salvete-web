export async function routeAuthenticatedRequest(
  request: Request,
  assets: { fetch(request: Request): Promise<Response> } | undefined,
  render: (request: Request) => Promise<Response>,
) {
  const path = new URL(request.url).pathname;
  if (path.startsWith('/_next/static/') || path === '/favicon.svg') {
    if (!assets) return new Response('Asset service unavailable', { status: 503 });
    return assets.fetch(request);
  }
  return render(request);
}

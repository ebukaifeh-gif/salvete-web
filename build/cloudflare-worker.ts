import handler from 'vinext/server/fetch-handler';
import { verifyAccess, ownerRequest, type AccessConfig } from '../lib/access';
import { routeAuthenticatedRequest } from '../lib/asset-routing';

export default {
  async fetch(request: Request, env: Cloudflare.Env & AccessConfig & { ASSETS?: Fetcher }, ctx: ExecutionContext) {
    if (new URL(request.url).hostname !== 'ego.salvete.xyz') return new Response('Not found', { status: 404 });
    const owner = await verifyAccess(request.headers.get('cf-access-jwt-assertion'), env);
    if (!owner) return new Response('Sign in through the private Oji Ego address to continue.', {
      status: 403, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' },
    });
    const response = await routeAuthenticatedRequest(ownerRequest(request, owner), env.ASSETS, req => handler.fetch(req, env, ctx));
    const secured = new Response(response.body, response);
    secured.headers.set('Cache-Control', 'no-store');
    secured.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    secured.headers.set('X-Content-Type-Options', 'nosniff');
    secured.headers.set('Referrer-Policy', 'same-origin');
    secured.headers.set('Content-Security-Policy', "frame-ancestors 'none'");
    return secured;
  },
};

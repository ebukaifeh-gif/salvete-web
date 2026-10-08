import assert from 'node:assert/strict';
import { generateKeyPair, SignJWT, createLocalJWKSet, exportJWK } from 'jose';
import { verifyAccess, ownerRequest } from '../lib/access.ts';
import { routeAuthenticatedRequest } from '../lib/asset-routing.ts';
const { privateKey, publicKey } = await generateKeyPair('RS256');
const jwk = { ...await exportJWK(publicKey), kid: 'test', alg: 'RS256', use: 'sig' };
const keys = createLocalJWKSet({ keys: [jwk] });
const config = { ACCESS_TEAM_DOMAIN: 'oji-test.cloudflareaccess.com', ACCESS_AUD: 'oji-test-audience', OWNER_EMAIL: 'owner@example.com' };
const sign = (changes = {}, audience = config.ACCESS_AUD, expiry = '1h') => new SignJWT({ email: config.OWNER_EMAIL, ...changes }).setProtectedHeader({ alg: 'RS256', kid: 'test' }).setIssuer(`https://${config.ACCESS_TEAM_DOMAIN}`).setAudience(audience).setSubject('owner').setIssuedAt().setExpirationTime(expiry).sign(privateKey);
const token = await sign();
assert.equal((await verifyAccess(token, config, keys)).email, config.OWNER_EMAIL);
for (const bad of [null, 'invalid', await sign({ email: 'stranger@example.com' }), await sign({}, 'wrong-audience'), await sign({}, undefined, '-1h'), token.slice(0, -10) + 'tampered']) assert.equal(await verifyAccess(bad, config, keys), null);
assert.equal(await verifyAccess(token, {}, keys), null);
assert.equal(await verifyAccess(token, { ...config, ACCESS_TEAM_DOMAIN: 'evil.example.com' }, keys), null);
const request = ownerRequest(new Request('https://ego.salvete.xyz/api/state', { headers: { 'oai-authenticated-user-id': 'attacker', 'oai-authenticated-user-email': 'attacker@example.com', 'oai-authenticated-user-full-name': 'attacker' } }), { email: config.OWNER_EMAIL, userId: 'oji-ego-owner' });
assert.equal(request.headers.get('oai-authenticated-user-id'), 'oji-ego-owner');
assert.equal(request.headers.get('oai-authenticated-user-full-name'), null);
console.log('Access checks passed: owner identity, signature, expiry, audience, missing configuration and spoofed headers.');
const render = async () => new Response('application');
const assets = { fetch: async req => new Response(new URL(req.url).pathname.endsWith('.css') ? 'body{background:#101010}' : 'console.log("loaded")', { headers: { 'Content-Type': new URL(req.url).pathname.endsWith('.css') ? 'text/css' : 'application/javascript' } }) };
for (const [path, type] of [['/_next/static/css/index.css','text/css'], ['/_next/static/chunks/app.js','application/javascript']]) {
  const res = await routeAuthenticatedRequest(new Request('https://ego.salvete.xyz'+path),assets,render);
  assert.equal(res.status,200); assert.equal(res.headers.get('Content-Type'),type);
}
assert.equal(await (await routeAuthenticatedRequest(new Request('https://ego.salvete.xyz/api/state'),assets,render)).text(),'application');
assert.equal((await routeAuthenticatedRequest(new Request('https://ego.salvete.xyz/_next/static/css/index.css'),undefined,render)).status,503);
console.log('Asset routing checks passed: CSS and JavaScript use the asset binding; data requests use the app.');

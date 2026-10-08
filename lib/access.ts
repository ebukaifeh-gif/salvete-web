import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose';

export type AccessConfig = {
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  OWNER_EMAIL?: string;
};
const keySets = new Map<string, JWTVerifyGetKey>();

export async function verifyAccess(token: string | null, config: AccessConfig, testKey?: JWTVerifyGetKey) {
  const { ACCESS_TEAM_DOMAIN: domain, ACCESS_AUD: audience, OWNER_EMAIL: owner } = config;
  if (!token || !domain || !audience || !owner || !/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(domain)) return null;
  const issuer = `https://${domain}`;
  try {
    let keys = testKey ?? keySets.get(issuer);
    if (!keys) {
      keys = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
      keySets.set(issuer, keys);
    }
    const { payload } = await jwtVerify(token, keys, {
      issuer, audience, algorithms: ['RS256'], requiredClaims: ['exp', 'iat', 'sub', 'email'],
    });
    if (typeof payload.email !== 'string' || payload.email.toLowerCase() !== owner.toLowerCase()) return null;
    return { email: owner.toLowerCase(), userId: 'oji-ego-owner' };
  } catch { return null; }
}

export function ownerRequest(request: Request, owner: { email: string; userId: string }) {
  const headers = new Headers(request.headers);
  for (const name of [...headers.keys()]) {
    if (name.startsWith('oai-authenticated-user-')) headers.delete(name);
  }
  headers.set('oai-authenticated-user-id', owner.userId);
  headers.set('oai-authenticated-user-email', owner.email);
  return new Request(request, { headers });
}

import { readFile, writeFile, appendFile } from 'node:fs/promises';

const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const token = process.env.CLOUDFLARE_API_TOKEN;
const domain = 'ego.salvete.xyz';
const email = 'ebukaifeh@gmail.com';
const appName = 'Oji Ego — private';
if (!account || !token) throw new Error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in GitHub Actions secrets.');
const base = `/accounts/${account}`;

async function api(path, method = 'GET', body, permission = 'Cloudflare API') {
  const response = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    // Include only the provider's error explanation, with credentials and identifiers redacted.
    const reason = (data.errors || []).map(e => String(e.message || '')).join('; ').replaceAll(token, '[redacted]').replaceAll(account, '[account]').slice(0, 400);
    throw new Error(`${permission} failed (HTTP ${response.status}; codes ${(data.errors || []).map(e => e.code).join(',') || 'unknown'}): ${reason}. Check token permissions and Cloudflare Zero Trust setup. Nothing has been made public by this failure.`);
  }
  return data;
}
async function list(path, permission) {
  const all = [];
  for (let page = 1; page <= 100; page++) {
    const data = await api(`${path}${path.includes('?') ? '&' : '?'}page=${page}&per_page=50`, 'GET', undefined, permission);
    if (!Array.isArray(data.result)) throw new Error(`Unexpected ${permission} response`);
    all.push(...data.result);
    if (!data.result_info || page >= (data.result_info.total_pages || 1)) return all;
  }
  throw new Error(`Too many ${permission} results; refusing an incomplete lookup.`);
}

// Complete all read-only permission checks before creating any infrastructure.
const org = (await api(`${base}/access/organizations`, 'GET', undefined, 'Access: Organizations read (Zero Trust team must exist)')).result;
if (!org?.auth_domain || !/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(org.auth_domain)) throw new Error('Complete Cloudflare Zero Trust team setup in your own browser first.');
const idps = await list(`${base}/access/identity_providers`, 'Access: Identity Providers read');
const apps = await list(`${base}/access/apps`, 'Access: Apps and Policies read');
const databases = await list(`${base}/d1/database`, 'D1 read');
const domains = await list(`${base}/workers/domains`, 'Workers Scripts read');
const zones = await list(`/zones?name=salvete.xyz`, 'Zone read');
if (zones.length !== 1 || zones[0].name !== 'salvete.xyz' || zones[0].account?.id !== account) throw new Error('The token must have access to salvete.xyz in the selected account.');
if (domains.some(d => d.hostname === domain && d.service !== 'oji-ego')) throw new Error('ego.salvete.xyz is already attached to another Worker. No existing mapping was changed.');
let app = apps.find(a => a.domain === domain);
if (app && app.name !== appName) throw new Error('An existing Access application already protects this hostname. Review it before migration.');
let otp = idps.find(i => i.type === 'onetimepin');
if (!otp) otp = (await api(`${base}/access/identity_providers`, 'POST', { name: 'One-time PIN', type: 'onetimepin', config: {} }, 'Access: Identity Providers edit')).result;
if (!app) app = (await api(`${base}/access/apps`, 'POST', {
  name: appName, domain, type: 'self_hosted', session_duration: '12h',
  allowed_idps: [otp.id], auto_redirect_to_identity: false, app_launcher_visible: false,
  http_only_cookie_attribute: true, same_site_cookie_attribute: 'lax',
}, 'Access: Apps and Policies edit')).result;
if (!app?.id || !app.aud) throw new Error('Access did not return a valid application audience.');
let policies = await list(`${base}/access/apps/${app.id}/policies`, 'Access: Apps and Policies read');
if (!policies.length) {
  await api(`${base}/access/apps/${app.id}/policies`, 'POST', {
    name: 'Ebuka only', decision: 'allow', precedence: 1,
    include: [{ email: { email } }], exclude: [], require: [],
  }, 'Access: Apps and Policies edit');
  policies = await list(`${base}/access/apps/${app.id}/policies`, 'Access: Apps and Policies read');
}
const grants = policies.filter(p => p.decision !== 'deny');
if (grants.length !== 1 || grants[0].decision !== 'allow' || grants[0].include?.length !== 1 || grants[0].include[0].email?.email?.toLowerCase() !== email) throw new Error('The Access policy must allow only the owner email. Deployment stopped.');
if (!app.allowed_idps?.includes(otp.id)) throw new Error('Enable One-time PIN on the Oji Ego Access application.');

let database = databases.find(d => d.name === 'oji-ego-db');
if (!database) database = (await api(`${base}/d1/database`, 'POST', { name: 'oji-ego-db', primary_location_hint: 'weur' }, 'D1 edit')).result;
const databaseId = database.uuid || database.id;
if (!databaseId) throw new Error('D1 did not return a database identifier.');
const configPath = 'dist/server/wrangler.json';
const config = JSON.parse(await readFile(configPath, 'utf8'));
Object.assign(config, {
  name: 'oji-ego', account_id: account, workers_dev: false, preview_urls: false,
  routes: [{ pattern: domain, custom_domain: true }],
  d1_databases: [{ binding: 'DB', database_name: 'oji-ego-db', database_id: databaseId, migrations_dir: '../../drizzle' }],
  vars: { ACCESS_TEAM_DOMAIN: org.auth_domain, ACCESS_AUD: app.aud, OWNER_EMAIL: email },
  observability: { enabled: false },
});
config.assets = { ...config.assets, binding: 'ASSETS', run_worker_first: true };
await writeFile(configPath, JSON.stringify(config, null, 2));
console.log('Verified owner-only Access policy. Oji Ego deployment configuration is ready.');
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY,
  '\nOji Ego: owner-only email-code policy verified. Separate database prepared. Production URL after successful deployment: https://ego.salvete.xyz\n');

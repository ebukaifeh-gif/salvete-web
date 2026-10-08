# Oji Ego independent deployment

Target: `ego.salvete.xyz`, Worker `oji-ego`, database `oji-ego-db`.
Access: `ebukaifeh@gmail.com` only, through Cloudflare Access One-time PIN.
Subscriptions remain manual. No bank provider credentials or bank integrations are enabled.

The private Salvete repository hosts this app on the independent `oji-ego` branch. Its dedicated workflow is
`.github/workflows/deploy-oji-ego.yml`. The branch has its own source tree and never merges into Salvete's `main` branch. Its Worker and database are separate from Salvete.

## One-time prerequisites

1. In your own Cloudflare browser session, ensure Cloudflare Zero Trust is set up with a team domain. Complete any plan/terms steps yourself; the deployment script never subscribes to a paid plan.
2. GitHub Actions already has `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` for Salvete. The workflow first attempts these existing credentials. If permissions are insufficient, create a separate scoped token and save it as `OJI_CLOUDFLARE_API_TOKEN` in the same repository's Actions secrets. Never put tokens in source, logs or chat.
3. The migration token needs account-scoped Workers Scripts Edit, D1 Edit, Access Apps and Policies Edit, Access Identity Providers Edit, Access Organizations Read, plus Zone Read and Workers Routes Edit for salvete.xyz. Exact dashboard permission labels may vary. Limit resources to the existing account and salvete.xyz zone.
4. Re-run the failed Oji Ego workflow after configuring permissions. It performs read-only permission checks before infrastructure changes, creates only the named Oji Ego resources, and rejects conflicting hostname or access policies.

## Security and data

The production worker verifies Access JWT signature, issuer, audience, expiration and owner email before rendering or reading data. It strips spoofed identity headers, rejects other hostnames, disables workers.dev and preview URLs, and places static assets behind the worker. Missing authentication configuration denies access.

The existing ChatGPT-hosted app remains live during migration. Any data already entered there must be exported using Settings → JSON backup and restored inside the private Cloudflare app after signing in. The backup contains private financial information; keep it on your device. No financial data is committed to GitHub. Compare account balances and transaction counts after restore before using the new app as the primary copy.

The test suite covers authentication rejection and finance calculations; the first real email-code login, persistence and reload must be verified after deployment. A successful build does not prove email delivery or browser-session behavior.

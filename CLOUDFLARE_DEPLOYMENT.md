# Salvete Cloudflare deployment

The site builds as a Cloudflare Worker with static assets. The Worker name is `salvete-web`.

## First deployment

1. Authenticate Wrangler with the Salvete Cloudflare account:

   ```sh
   pnpm wrangler login
   ```

2. Deploy to a temporary `workers.dev` address while the domain transfer completes:

   ```sh
   pnpm deploy:cloudflare
   ```

3. Verify the homepage, Aster House guest flow, manager dashboard and service editor at the returned address.

## Connect the domain

Wait until `salvete.xyz` appears as an **Active** zone in Cloudflare. Then run:

```sh
pnpm deploy:cloudflare:domain
```

This attaches both `salvete.xyz` and `www.salvete.xyz` as Worker Custom Domains. Cloudflare creates the DNS records and certificates. Remove any existing CNAME records on those exact hostnames before attaching the Custom Domains.

Use `https://salvete.xyz` as the main address. In the Cloudflare dashboard, add a redirect rule from `www.salvete.xyz/*` to `https://salvete.xyz/$1` if a single canonical hostname is preferred.

## Non-interactive deployment

For CI, provide `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as protected secrets, then run the same deployment command. The API token needs Workers Scripts edit access and Zone DNS edit access when attaching the custom domains.

## Rollback

Cloudflare retains Worker versions. In **Workers & Pages → salvete-web → Deployments**, select the last healthy version and choose **Rollback**.

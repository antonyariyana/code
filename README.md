# Website

The site is served as Cloudflare Workers Static Assets. `wrangler.jsonc` configures `public/` as the asset directory and routes `/api/*` through `worker.js`. The contact endpoint sends messages through Resend.

## Configure the contact form

In the Cloudflare Worker settings, add these production environment variables:

- `RESEND_API_KEY` — store this as a secret.
- `CONTACT_TO` — store this as a secret; it is the private address that should receive messages.
- `CONTACT_FROM` — a sender address on a domain verified with Resend.

The recipient address is only used by the server-side Worker and is not included in the page.

The Worker build should deploy with Wrangler using the checked-in `wrangler.jsonc` configuration. Ensure the Cloudflare Worker build's deploy command is `npx wrangler deploy`.
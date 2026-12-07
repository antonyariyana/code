# Website

The site is served as Cloudflare Workers Static Assets. `wrangler.jsonc` configures `public/` as the asset directory and routes `/api/*` through `worker.js`. The contact endpoint sends messages through Resend.

## Configure the contact form

For the production Worker:

- `EMAIL_API_KEY` — store this as a secret.
- `CONTACT_TO` — store this as a secret; it is the private address that should receive messages.
- `CONTACT_FROM` — set in `wrangler.jsonc` as a non-secret variable; it must be a sender address on a domain verified with Resend.

The recipient address is only used by the server-side Worker and is not included in the page.

The store is authored in `src/` with React and Tailwind CSS. Run `npm run dev` and open `/store.html` to preview it locally. Run `npm run build` to generate its static assets in `public/`; then deploy the Worker with `npx wrangler deploy` using the checked-in `wrangler.jsonc` configuration.

Store product photos are stored in `public/images/store/` and referenced by the matching entries in `src/products.ts`. Photo source URLs are recorded there; confirm reuse rights before adding or replacing product imagery.
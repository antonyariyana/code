# Website

The site is a static HTML page. Its contact form is handled by the Cloudflare Pages Function at `functions/api/contact.js` and sent through Resend.

## Configure the contact form

In the Cloudflare Pages project settings, add these production environment variables:

- `RESEND_API_KEY` — store this as a secret.
- `CONTACT_TO` — store this as a secret; it is the private address that should receive messages.
- `CONTACT_FROM` — a sender address on a domain verified with Resend.

Configure the same values for Preview deployments if you want the form to work on preview URLs. The recipient address is only used by the server-side function and is not included in the page.
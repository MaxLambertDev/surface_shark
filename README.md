# Surface Shark Exteriors
Next.js App Router prototype with static export and responsive CSS. Requires Node.js 20.9+.

## Windows local launch
Extract this folder to Desktop. Open PowerShell in the extracted folder, run `npm install` then `npm run dev`. Visit http://localhost:3000. Or double-click START-WEBSITE.cmd.

## Before publication
- Confirm service areas, services, business contact details, insurance and operating policies.
- Replace gallery placeholders with genuine project photography; the brand board is illustrative.
- Connect quote form to a real secure endpoint/CRM, update privacy policy and add conversion tracking with consent as appropriate.
- Expand city pages with genuinely unique local information before indexing; do not use near-duplicate doorway pages.
- Set NEXT_PUBLIC_SITE_URL to the confirmed HTTPS domain in `.env.local` or build environment to enable canonical URLs, sitemap and indexing. Review all pages first. Prototype is noindex by default.
- Run `npm run build`; deploy the `out/` directory to static hosting. Check Lighthouse, mobile layouts, links, accessibility and Search Console.

## Cloudflare Workers
- Build with `npm run build` and deploy with `npx wrangler deploy`. Wrangler serves the static export in `out/`; no Worker script or runtime environment variables are required.
- Set `NEXT_PUBLIC_SITE_URL` to the confirmed public HTTPS origin in the Cloudflare **build** environment. Set `NEXT_PUBLIC_ENABLE_INDEXING=true` only after reviewing the site and confirming it is ready for indexing. Without both settings the site remains noindex, robots disallows crawling, and the sitemap is empty. Rebuild after changing either value.
- Directory pages use trailing-slash URLs. Missing pages return the exported 404 page with a 404 status. No real lead submission is enabled.

## Estimate API integration

The form fields are usable, but submission is unavailable until a real backend is deployed. A future Worker endpoint (for example `/api/quote`) can receive the field values and deliver inquiries to a recipient or CRM. Validate input on the server, protect against abuse, and confirm delivery before displaying success. Route the endpoint to the Worker; the current static-assets-only configuration does not provide an API. Update the privacy policy for the actual data handling and test delivery and failure handling end to end before enabling submission.

# Gemi website

The public website for the Shopify app Gemi: ChatGPT Claude SEO AEO. Live address: https://gemigpt.com

Plain HTML and CSS with one small script. There is nothing to install or build: edit a file, then push it.

## Hosting on Vercel

Import this repo in Vercel with the framework preset "Other" and no build command. Every push to `main` then goes live by itself. `vercel.json` sets caching and security headers; `.vercelignore` keeps this README off the public site. Add `gemigpt.com` under the project's Domains settings.

## Before the App Store launch

When the App Store listing is live, search for "Coming soon to the Shopify App Store" and replace it with a link to the listing (`index.html`, `pricing.html`, `llms.txt`).

## Keep in step with the app

- Prices and limits come from `app/lib/plans.ts` in the app repo. They appear in `pricing.html`, `index.html` and `llms.txt`.
- The privacy policy matches `app/lib/legal/privacy.ts`, plus a short section about this website. Use the same details in the app's `.env`: `LEGAL_NAME`, `LEGAL_ADDRESS` and `SUPPORT_EMAIL`.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `features.html`, `pricing.html`, `support.html` | Main pages |
| `privacy.html`, `terms.html`, `404.html` | Legal and error pages |
| `assets/style.css` | All styles |
| `assets/answers.js` | Switches the example answers on the home page |
| `sitemap.xml`, `robots.txt`, `llms.txt` | For search engines and AI crawlers |

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

The font is Schibsted Grotesk, under the SIL Open Font License (`assets/fonts/OFL.txt`).

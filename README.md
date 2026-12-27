# GemiGPT website

The public website for GemiGPT, a Shopify app (full app name: Gemi: ChatGPT Claude SEO AEO). Live address: https://www.gemigpt.com

Plain HTML and CSS, no scripts. There is nothing to install or build: edit a file, then push it.

## Hosting on Vercel

Import this repo in Vercel with the framework preset "Other" and no build command. Every push to `main` then goes live by itself. `vercel.json` sets caching and security headers; `.vercelignore` keeps this README off the public site. `www.gemigpt.com` is the main domain; `gemigpt.com` redirects to it.

## Before the App Store launch

When the App Store listing is live, search for "Coming soon to the Shopify App Store" and replace it with a link to the listing (`index.html`, `pricing.html`, `llms.txt`).

## Keep in step with the app

- Prices and limits come from `app/lib/plans.ts` in the app repo. They appear in `pricing.html`, `index.html` and `llms.txt`.
- The privacy policy matches `app/lib/legal/privacy.ts`, plus a short section about this website. Use the same details in the app's `.env`: `LEGAL_NAME`, `LEGAL_ADDRESS` and `SUPPORT_EMAIL`.

## App screens on the home page

The four app pictures in `index.html` are in `assets/screens/` (one wide and one `-phone` version each) and show sample numbers. Replace them with real screenshots when you have them.

Public addresses have no `.html`: `features.html` is served at `/features`. `cleanUrls` in `vercel.json` does this and redirects the old addresses, so write links as `/features`.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `features.html`, `pricing.html`, `support.html` | Main pages |
| `privacy.html`, `terms.html`, `404.html` | Legal and error pages |
| `assets/style.css` | All styles |
| `sitemap.xml`, `robots.txt`, `llms.txt` | For search engines and AI crawlers |

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

The font is Schibsted Grotesk, under the SIL Open Font License (`assets/fonts/OFL.txt`).

## IndexNow

`e2d8360ec2a963173e175f136f8105f6.txt` proves to Bing, Yandex, Naver, Seznam and Yep that page updates come from this site. Keep it in the root folder and don't rename it.

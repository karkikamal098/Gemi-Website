# GemiGPT website

The public website for GemiGPT, a Shopify app (full app name: Gemi: ChatGPT Claude SEO AEO). Live address: https://www.gemigpt.com

Plain HTML and CSS, no scripts. One script, `tools/build.mjs`, writes all the pages, `sitemap.xml`, `robots.txt` and `llms.txt`.

## Changing the site

1. Change the text in `tools/build.mjs`, not in the `.html` files. The next build writes those files again, so edits made in them are lost.
2. Build, with the folder of the app repo in `GEMI_APP` (needs Node 22 or later):

   ```
   GEMI_APP=../gemi-app node --experimental-strip-types tools/build.mjs
   ```

3. When a page's content changes, change its date in `UPDATED` at the top of the script. The sitemap uses it.
4. Commit and push. Vercel puts it live.

Styles are in `assets/style.css`, which you edit directly.

## Hosting on Vercel

Import this repo in Vercel with the framework preset "Other" and no build command. Every push to `main` then goes live by itself. `vercel.json` sets caching and security headers; `.vercelignore` keeps this README and `tools/` off the public site. `www.gemigpt.com` is the main domain; `gemigpt.com` and Vercel's own address, `gemi-website-azure.vercel.app`, redirect to it, so search engines list only one.

## Before the App Store launch

When the App Store listing is live, search for "Coming soon to the Shopify App Store" and replace it with a link to the listing in `tools/build.mjs`, then build.

## Keep in step with the app

- Prices and limits come from `app/lib/plans.ts` in the app repo. The build reads them from there, so build again when they change.
- The privacy policy matches `app/lib/legal/privacy.ts`, plus a short section about this website. Use the same details in the app's `.env`: `LEGAL_NAME`, `LEGAL_ADDRESS` and `SUPPORT_EMAIL`.

## App screens on the home page

The four app pictures in `index.html` are in `assets/screens/` (one wide and one `-phone` version each) and show sample numbers. Replace them with real screenshots when you have them.

Public addresses have no `.html`: `features.html` is served at `/features`. `cleanUrls` in `vercel.json` does this and redirects the old addresses, so write links as `/features`.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `features.html`, `pricing.html`, `support.html` | Main pages |
| `privacy.html`, `terms.html`, `404.html` | Legal and error pages |
| `tools/build.mjs` | Writes the pages; change text here |
| `assets/style.css` | All styles |
| `sitemap.xml`, `robots.txt`, `llms.txt` | For search engines and AI crawlers |

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

The font is Schibsted Grotesk, under the SIL Open Font License (`assets/fonts/OFL.txt`).

## IndexNow

`e2d8360ec2a963173e175f136f8105f6.txt` proves to Bing, Yandex, Naver, Seznam and Yep that page updates come from this site. Keep it in the root folder and don't rename it.

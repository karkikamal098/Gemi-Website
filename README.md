# Gemi website

The public website for Gemi, a Shopify app for AI search visibility. Live address: https://gemigpt.com

Plain HTML and CSS with one small script. There is nothing to install or build: edit a file, push it, and upload the folder to any web host.

## Fill in before launch

Search the project for these and replace them (Ctrl+Shift+H in VS Code):

| Find | Replace with | Used in |
| --- | --- | --- |
| `[support email]` | Support address | support, privacy, terms |
| `[business name]` | Legal or trading name | privacy, terms |
| `[business address]` | Business address | privacy, terms |
| `[server location]` | Country of the Hetzner server | privacy |
| `[country]` | Country whose law applies | terms |

Each one is wrapped in `<span class="blank">`, which draws a red dashed line under it. Remove the span when you fill it in.

When the App Store listing is live, search for "Coming soon to the Shopify App Store" and replace it with a link to the listing (`index.html`, `pricing.html`, `llms.txt`).

## Keep in step with the app

- Prices and limits come from `app/lib/plans.ts` in the app repo. They appear in `pricing.html`, `index.html` and `llms.txt`.
- The privacy policy matches `app/lib/legal/privacy.ts`, plus a short section about this website.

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

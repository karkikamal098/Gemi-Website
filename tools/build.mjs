// Builds every page of www.gemigpt.com. Change the text here, not in the .html files: each run writes them again.
// Run from the website folder, with the app repo's folder in GEMI_APP (prices, limits and the privacy policy come from it):
//   GEMI_APP=../gemi-app node --experimental-strip-types tools/build.mjs
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const APP = resolve(process.env.GEMI_APP || `${OUT}/../gemi-app`);
const fromApp = (path) => import(pathToFileURL(`${APP}/${path}`).href);
const { PLANS, PLAN_LIMITS, TRIAL_DAYS, TRIAL_PROMPT_LIMIT, TRIAL_MODEL_CHECK_LIMIT, TRIAL_LIVE_CHECK_LIMIT, TRIAL_DRAFT_LIMIT, TRIAL_CONTENT_LIMIT } = await fromApp("app/lib/plans.ts");
const { privacyPolicy, PRIVACY_UPDATED } = await fromApp("app/lib/legal/privacy.ts");

const DOMAIN = "https://www.gemigpt.com";
// The company name appears only in the privacy policy and terms, which have to say who runs the app.
const EMAIL = "support@gemigpt.com", NAME = "GEMI LLC", ADDRESS = "Boston, USA", HOSTING = "[server location]";
const LEGAL_DATE = "2026-12-27"; // the date shown on the privacy policy and terms
// The day each page's content last changed, for the sitemap. Change a date only when that page really changes.
const UPDATED = { "index.html": "2026-12-28", "features.html": "2026-12-28", "pricing.html": "2026-12-28", "support.html": "2026-12-28", "privacy.html": "2026-12-27", "terms.html": "2026-12-27" };
// What GemiGPT is, in the same words everywhere: home page, llms.txt and every site that lists the app.
const WHAT = "GemiGPT is a Shopify app that scores how ready a store is for AI search, drafts missing product text for the merchant to approve, and tracks whether ChatGPT, Gemini, Perplexity and Claude name the store.";
const OG_ALT = "GemiGPT logo above the words “Improve your Shopify store’s visibility in AI search”";
const ORG = { "@id": `${DOMAIN}/#organization` };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const blanks = (html) => html.replaceAll(" in [server location],", ",").replace(/support@gemigpt\.com/g, '<a href="mailto:support@gemigpt.com">support@gemigpt.com</a>');
const n = (x) => x.toLocaleString("en-US");

const LOGO = '<a class="logo" href="index.html" aria-label="Gemi home"><svg viewBox="0 0 512 512" width="28" height="28" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#FF8A2B"/><g transform="translate(-6 -4)"><path d="M317.97 149.12A118 118 0 1 0 354.00 234.00" fill="none" stroke="#1C1917" stroke-width="52" stroke-linecap="round"/><polyline points="354,234 254,234" fill="none" stroke="#1C1917" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/><polyline points="327.4,325.4 402,400" fill="none" stroke="#1C1917" stroke-width="60" stroke-linecap="round" stroke-linejoin="round"/></g></svg>Gemi</a>';
// The site calls the app GemiGPT. The full app name stays once in the legal pages, llms.txt and structured data.
const FULL = "Gemi: ChatGPT Claude SEO AEO";
const brand = (t) => t
  .replace(/Gemi: ChatGPT Claude SEO AEO \((?:&quot;|")Gemi(?:&quot;|")\)/g, `GemiGPT (full app name: ${FULL})`)
  .replace(/\bGemi\b(?!: ChatGPT)/g, "GemiGPT");
// Public addresses have no .html: "/features", not "/features.html". Vercel's cleanUrls serves the files and redirects the old addresses.
const clean = (t) => t
  .replace(/(href|src|srcset)="(?!https?:|#|mailto:|\/)/g, '$1="/')
  .replace(/(href="|https:\/\/www\.gemigpt\.com)\/index\.html/g, "$1/")
  .replace(/(href="|https:\/\/www\.gemigpt\.com)\/(features|pricing|support|privacy|terms)\.html/g, "$1/$2");
const NAV = [["features.html", "Features"], ["pricing.html", "Pricing"], ["support.html", "Support"]];
function page({ file, title, desc, body, jsonld, script, main = "" }) {
  const missing = file === "404.html"; // the error page has no address of its own, so search engines are told to skip it
  const url = `${DOMAIN}/${file === "index.html" ? "" : file}`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Gemi">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${missing ? "" : `<meta property="og:url" content="${url}">\n`}<meta property="og:image" content="${DOMAIN}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OG_ALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image:alt" content="${esc(OG_ALT)}">
<meta name="theme-color" content="#FF8A2B">
<link rel="icon" href="favicon.ico" sizes="32x32">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="preload" href="assets/fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
${(jsonld || []).map((j) => `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", ...j }, null, 2).replace(/</g, "\\u003c")}\n</script>`).join("\n")}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    ${LOGO}
    <nav aria-label="Main">
${NAV.map(([h, l]) => `      <a href="${h}"${h === file ? ' aria-current="page"' : ""}>${l}</a>`).join("\n")}
    </nav>
    <a class="button small" href="pricing.html">See pricing</a>
  </div>
</header>
<main id="main"${main ? ` class="${main}"` : ""}>
${blanks(body)}
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <p class="foot-about">${LOGO}<br>AI SEO and AEO for Shopify stores.</p>
    <nav aria-label="Footer">
      <a href="features.html">Features</a>
      <a href="pricing.html">Pricing</a>
      <a href="support.html">Support</a>
      <a href="privacy.html">Privacy</a>
      <a href="terms.html">Terms</a>
    </nav>
    <p class="fine">Gemi is an independent app. It isn't made or endorsed by Shopify, OpenAI, Google, Anthropic or Perplexity. Product names belong to their owners.</p>
${file === "index.html" ? `    <p class="fine">Listed on <a href="https://twelve.tools">Twelve Tools</a>.</p>\n    <p class="fine"><a href="https://smollaunch.com" target="_blank" rel="noopener">
  <img src="https://smollaunch.com/badges/featured.svg" alt="GemiGPT — Featured on Smol Launch" loading="lazy" width="250" height="60" />
</a></p>\n    <p class="fine"><a href="https://peerpush.com/p/gemigpt" target="_blank" rel="noopener">
  <img src="https://peerpush.com/p/gemigpt/badge.png" alt="GemiGPT on PeerPush" loading="lazy" width="230" height="65" />
</a></p>\n` : ""}  </div>
</footer>
${script ? `<script src="assets/${script}" defer></script>\n` : ""}</body>
</html>
`;
  const out = brand(html);
  writeFileSync(`${OUT}/${file}`, clean(out));
}


/* ---------- App pictures, drawn by hero/screens.py (sample data) ---------- */
const shot = (name, alt, eager) => `<picture class="shot"><source media="(max-width: 34rem)" srcset="assets/screens/${name}-phone.webp" width="880" height="1000"><img src="assets/screens/${name}.webp" width="1280" height="1000" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
const homeScreen = shot("home", "Gemi's Home page with sample data: an AI Readiness score of 69 out of 100, 412 visits from AI assistants, and a list of top fixes.", true);
const fixScreen = shot("drafts", "Gemi's draft review page with sample data: AI drafts for two short product descriptions, each with Apply and Dismiss buttons.");
const visScreen = shot("visibility", "Gemi's AI visibility page with sample data: how often ChatGPT, Gemini, Perplexity and Claude name the store, and results for four tracked questions.");
const trafficScreen = shot("traffic", "Gemi's AI traffic section with sample data: visits, orders and revenue from ChatGPT, Perplexity, Gemini, Copilot and Claude.");

/* ---------- Icons, drawn for this site ---------- */
const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GRID = [
  ["readiness", "AI Readiness score", "A score out of 100, with the gaps that cost you most at the top.", '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>'],
  ["fixes", "AI product fixes", "Drafts for descriptions, titles, meta descriptions and alt text. You approve each one.", '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>'],
  ["structured-data", "Structured data", "Prices, stock, brand and ratings in a format AI and Google can read.", '<path d="M8 6l-5 6 5 6"/><path d="M16 6l5 6-5 6"/>'],
  ["visibility", "AI visibility tracking", "See whether ChatGPT, Gemini, Claude and Perplexity name your store.", '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'],
  ["traffic", "AI traffic and revenue", "Visits, orders and revenue from eight AI assistants.", '<path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V6"/><path d="M17 16V9"/>'],
  ["bing", "Bing and Copilot", "Bing hears about changed products within minutes.", '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 3v4h-4"/>'],
  ["accuracy", "Accuracy Guard", "Flags wrong prices, stock and return policies in AI answers.", '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'],
  ["content", "Content studio", "Drafts FAQ pages and buying guides from your own products.", '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7"/><path d="M9 16h5"/>'],
  ["feed", "ChatGPT product feed", "Your catalog in OpenAI's format, rebuilt every night.", '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/>'],
];

/* ---------- Plan boxes ---------- */
const FIRST = { Starter: "Includes", Growth: "Everything in Starter, plus", Pro: "Everything in Growth, plus" };
const skip = /^Everything in|tracked prompts|model-only|AI product drafts/;
const planBoxes = (h) => `<div class="plans">
${PLANS.map((p) => { const l = PLAN_LIMITS[p.name]; return `    <div class="plan${p.popular ? " main" : ""}">
      ${p.popular ? '<p class="popular">Most popular</p>' : ""}
      <${h}>${p.name}</${h}>
      <p class="price">$${p.priceUsd}<small> a month</small></p>
      <p>${esc(p.summary)}.</p>
      <dl>
        <div><dt>AI assistants</dt><dd>${l.engines}</dd></div>
        <div><dt>Tracked questions</dt><dd>${n(l.prompts)}</dd></div>
        <div><dt>Model-only checks</dt><dd>${n(l.modelChecks)} a month</dd></div>
        <div><dt>Live checks</dt><dd>${n(l.liveChecks)} a month</dd></div>
        <div><dt>AI product drafts</dt><dd>${n(l.aiDrafts)} a month</dd></div>${l.contentDrafts ? `
        <div><dt>Content drafts</dt><dd>${n(l.contentDrafts)} a month</dd></div>` : ""}
      </dl>
      <p class="incl">${FIRST[p.name]}:</p>
      <ul>
${p.features.filter((f) => !skip.test(f.text)).map((f) => `        <li>${esc(f.text.replace(/^Content studio.*/, "Content studio for FAQ pages and buying guides"))}${f.comingSoon ? " (coming soon)" : ""}</li>`).join("\n")}
      </ul>
    </div>`; }).join("\n")}
  </div>`;

/* ---------- Home ---------- */
const faq = [
  ["What is AEO?", "AEO stands for answer engine optimization. SEO helps a page show up in search results. AEO helps an AI assistant understand your products well enough to name them when a shopper asks what to buy. Both depend on complete, accurate product data."],
  ["Can Gemi guarantee that ChatGPT will recommend my store?", "No, and nobody can. Each assistant decides what to recommend. Gemi makes your product data complete and readable, shows you what the assistants answer, and tells you when an answer about your store is wrong."],
  ["Does Gemi change my theme or products without asking?", "No. Structured data runs as a theme app embed that you switch on or off, so your theme files stay as they are. AI drafts wait for your approval, and you can undo a change after applying it."],
  ["Which AI assistants does it track?", "ChatGPT, Gemini and Perplexity on Starter. Growth and Pro add Claude. For Copilot (Bing AI), Gemi counts visits and orders but doesn't ask it your questions."],
  ["Is there a free plan?", `There is no free plan. Every plan starts with a ${TRIAL_DAYS}-day free trial, billed through Shopify after that.`],
  ["What happens to my data if I uninstall?", "Shopify sends Gemi a deletion request 48 hours after you uninstall, and Gemi then deletes your store's data. The <a href=\"privacy.html\">privacy policy</a> lists the one record that stays and why."],
];
const faqHtml = (items) => `<div class="faq">\n${items.map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${a}</p></details>`).join("\n")}\n    </div>`;
const faqLd = (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });

const FACTS = [
  ["Checks", "12 things on every product, plus your store setup: blocked AI crawlers, structured data, password protection and <code>llms.txt</code>"],
  ["Drafts", "Product descriptions, page titles, meta descriptions and alt text. FAQ pages and buying guides on Growth and Pro. Nothing changes until you approve it"],
  ["Tracks", "Whether ChatGPT, Gemini, Perplexity and Claude name your store, and where you sit in the list"],
  ["Counts", "Visits, orders and revenue from eight AI assistants, including Copilot"],
  ["Works in", "Your Shopify admin. It adds structured data without editing your theme files"],
  ["Costs", `From $${Math.min(...PLANS.map((p) => p.priceUsd))} a month, with a ${TRIAL_DAYS}-day free trial. <a href="pricing.html">Compare plans</a>`],
];
const HOME_DESC = "GemiGPT is a Shopify app that fixes the product data AI assistants read, and tracks whether ChatGPT, Gemini, Perplexity and Claude name your store.";
page({
  file: "index.html", title: "GemiGPT: AI SEO and AEO app for Shopify stores", desc: HOME_DESC,
  jsonld: [
    { "@type": "Organization", ...ORG, name: "GemiGPT", url: `${DOMAIN}/`, logo: `${DOMAIN}/assets/icon-512.png`, email: EMAIL,
      description: `The team behind GemiGPT, a Shopify app that scores how ready a store is for AI search, drafts missing product text for approval, and tracks whether ChatGPT, Gemini, Perplexity and Claude name the store.`,
      sameAs: ["https://peerpush.com/p/gemigpt"] },
    { "@type": "WebSite", "@id": `${DOMAIN}/#website`, name: "GemiGPT", url: `${DOMAIN}/`, publisher: ORG },
    { "@type": "SoftwareApplication", "@id": `${DOMAIN}/#app`, name: "GemiGPT", alternateName: FULL, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: HOME_DESC, url: `${DOMAIN}/`,
      screenshot: `${DOMAIN}/assets/screens/home.webp`, publisher: ORG,
      offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: String(p.priceUsd), priceCurrency: "USD", description: `${p.summary}. Price per month, after a ${TRIAL_DAYS}-day free trial.`,
        priceSpecification: { "@type": "UnitPriceSpecification", price: String(p.priceUsd), priceCurrency: "USD", billingDuration: "P1M" } })) },
    faqLd(faq),
  ],
  body: `<section class="hero wrap">
  <div>
    <p class="kind">AI SEO and AEO app for Shopify</p>
    <h1>Improve your Shopify store’s visibility in AI search</h1>
    <p>GemiGPT fixes the product data that AI assistants read. It also shows you when ChatGPT, Gemini, Perplexity or Claude names your store.</p>
    <p class="actions"><a class="button" href="pricing.html">See plans and prices</a> <a class="more" href="features.html">See all features</a></p>
    <p class="status">Coming soon to the Shopify App Store. ${TRIAL_DAYS}-day free trial on every plan.</p>
  </div>
  <div>
    ${homeScreen}
  </div>
</section>

<section class="band">
  <div class="wrap about">
    <div>
      <h2>What is GemiGPT?</h2>
      <p class="lead">GemiGPT is a Shopify app that gets your store ready for AI search.</p>
      <p>When a shopper asks ChatGPT what to buy, it works from what it can read about your store. If product details are missing, or your store blocks AI crawlers, it has little to go on.</p>
      <p>GemiGPT checks every product and your store setup, and drafts the missing text for you to approve. It can also write FAQ pages and buying guides. Then it asks the AI assistants your shoppers' questions and shows you whether they name your store.</p>
    </div>
    <dl class="facts">
${FACTS.map(([k, v]) => `      <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<section class="wrap">
  <h2>Everything for AI search, inside your Shopify admin</h2>
  <ul class="grid">
${GRID.map(([id, h, d, i]) => `    <li><a href="features.html#${id}">${icon(i)}<h3>${h}</h3><p>${d}</p></a></li>`).join("\n")}
  </ul>
</section>

<section class="band">
  <div class="wrap pair">
    <div>
      <h2>Fix what AI can't read</h2>
      <p>Gemi scans every active product and checks your store setup. You get one list, with the biggest gaps first.</p>
      <p>For missing or short text, Gemi writes a draft from the product's own details. You edit it, then apply it. Nothing in your store changes before that.</p>
      <p><a class="more" href="features.html#readiness">How the score works</a></p>
    </div>
    <div>${fixScreen}</div>
  </div>
</section>

<section class="wrap pair flip">
  <div>
    <h2>See which assistants name your store</h2>
    <p>Add the questions your shoppers ask. Gemi asks each assistant through the month and records whether you were mentioned, your place in the list and the sources used.</p>
    <p>On Growth and Pro, you also see which other brands were named, and Accuracy Guard flags wrong prices and policies.</p>
    <p><a class="more" href="features.html#visibility">How tracking works</a></p>
  </div>
  <div>${visScreen}</div>
</section>

<section class="band">
  <div class="wrap pair">
    <div>
      <h2>Know which assistant sends buyers</h2>
      <p>Gemi counts visits from ChatGPT, Perplexity, Gemini, Copilot, Claude, DeepSeek, Grok and Meta AI, and the orders those visitors place within 30 days.</p>
      <p>It counts only shoppers who allow analytics, and never stores their names, emails or addresses.</p>
      <p><a class="more" href="features.html#traffic">More on AI traffic</a></p>
    </div>
    <div>${trafficScreen}</div>
  </div>
</section>

<section class="wrap">
  <h2>Pricing</h2>
  <p>Every plan starts with a ${TRIAL_DAYS}-day free trial. Shopify adds Gemi to your normal bill.</p>
  ${planBoxes("h3")}
  <p><a class="more" href="pricing.html">Compare all plan features</a></p>
</section>

<section class="wrap split faq-section">
  <div><h2>Questions</h2></div>
  ${faqHtml(faq)}
</section>`,
});

/* ---------- Features ---------- */
const features = [
  { id: "readiness", h: "AI Readiness score", plan: "All plans", b: `<p>A score out of 100 for how well AI assistants can understand your store. Product data counts for 60% and store setup for 40%.</p>
    <p>For each product, Gemi checks the description length, Shopify category, images, alt text, meta description, brand, product type, page title, SKUs, price, stock and title length. For the store, it checks for password protection, blocked AI crawlers, <code>llms.txt</code>, <code>agents.md</code> and structured data.</p>
    <p>Every issue lists the products behind it, with a link to edit each one.</p>` },
  { id: "fixes", h: "AI product fixes", plan: "All plans, with monthly limits", b: `<p>Gemi drafts missing descriptions, page titles, meta descriptions and image alt text from the details already on the product. You can draft for one product or a whole page of them.</p>
    <p>Edit any draft, then apply or dismiss it. Gemi keeps the previous text so you can undo a change. If you've edited the field in Shopify since, it leaves your newer text alone.</p>` },
  { id: "structured-data", h: "Structured data", plan: "All plans", b: `<p>Adds JSON-LD to your product pages with price, stock, brand, barcode, category, images and review ratings for every variant. Your home page gets details about your business and site search.</p>
    <p>It's a theme app embed: you turn it on in the theme editor and can switch off any part. Your theme files aren't edited, and it adds no JavaScript.</p>` },
  { id: "bing", h: "Bing and Copilot", plan: "All plans", b: `<p>When a product's content changes, Gemi sends its address to IndexNow, so Bing and other search engines that use it know to look again. Only products that changed are sent.</p>
    <p>Copilot, which used to be called Bing AI, answers from Bing's index. Gemi also checks that your store doesn't block Bing's crawler, and counts the visits and orders that come from Copilot. It doesn't ask Copilot your tracked questions.</p>` },
  { id: "visibility", h: "AI visibility tracking", plan: "All plans", b: `<p>Add the questions your shoppers ask, or start from ideas built from your own products. Gemi asks each assistant and records whether your store is named, where it sits in the list, and whether your site is a source.</p>
    <p>There are two kinds of check. <strong>Model-only</strong> checks ask the assistant without web search and run on a schedule through the month. <strong>Live</strong> checks use web search, closer to what a shopper sees, and run when you add a question or press Check now.</p>
    <p>Starter tracks ChatGPT, Gemini and Perplexity. Growth and Pro add Claude, plus the competitors and sources that appear in the answers.</p>` },
  { id: "traffic", h: "AI traffic and revenue", plan: "All plans", b: `<p>Counts visits from ChatGPT, Perplexity, Gemini, Copilot, Claude, DeepSeek, Grok and Meta AI, and the orders those visitors place within 30 days. Each order is counted once.</p>
    <p>Gemi stores daily totals for each assistant. It counts only shoppers who allow analytics under your store's cookie settings, so the real numbers may be a little higher.</p>` },
  { id: "accuracy", h: "Accuracy Guard", plan: "Growth and Pro", b: `<p>Assistants sometimes get a price or a return window wrong. After each visibility check, Gemi compares what the answer says about your prices, stock, returns and shipping with your catalog and store policies.</p>
    <p>It marks a claim <mark class="wrong">Wrong</mark> when it contradicts your store, and <mark class="check">Check</mark> when it promises something your policy doesn't mention. When Gemi can't tell, it says nothing.</p>` },
  { id: "content", h: "Content studio", plan: "Growth and Pro", b: `<p>Drafts FAQ pages and buying guides from your products and policies. Edit the draft, then publish it or save it hidden. FAQs become pages in your store, and guides become blog posts.</p>` },
  { id: "markets", h: "Markets and languages", plan: "Pro", b: `<p>Give any tracked question a country and a language, and compare how often your store is named in each market.</p>` },
  { id: "feed", h: "ChatGPT product feed", plan: "Pro", b: `<p>A product file in OpenAI's feed format with one row for each variant: title, description, price, availability, images, options, ratings and return policy. Gemi rebuilds it every night.</p>
    <p>You submit the feed's address to OpenAI yourself. OpenAI decides which merchants it accepts.</p>` },
];
page({
  file: "features.html", title: "GemiGPT features: AI score, product fixes and tracking",
  desc: "What each GemiGPT feature does and which plan includes it: AI Readiness score, product drafts, structured data, AI visibility tracking and AI traffic.",
  body: `<section class="page-head"><div class="wrap"><h1>What GemiGPT does for your Shopify store</h1><p>Ten features that help AI assistants read your store, and show you what they say about it.</p></div></section>
<div class="wrap feature-layout">
  <nav class="toc" aria-label="Features on this page">
${features.map((f) => `    <a href="#${f.id}">${f.h}</a>`).join("\n")}
  </nav>
  <div>
${features.map((f) => `  <section class="feature" id="${f.id}">
    <h2>${f.h}</h2>
    <p class="on-plan"><a href="pricing.html">${f.plan}</a></p>
    ${f.b}
  </section>`).join("\n")}
  <p class="actions"><a class="button" href="pricing.html">See plans and prices</a></p>
  </div>
</div>`,
});

/* ---------- Pricing ---------- */
const L = PLAN_LIMITS, names = PLANS.map((p) => p.name);
const yes = '<span class="yes">Included</span>', no = '<span class="no">No</span>';
const has = (...w) => names.map((x) => (w.includes(x) ? yes : no));
const rows = [
  ["AI assistants tracked", names.map((x) => (L[x].engines === 4 ? "4" : `${L[x].engines}`))],
  ["Tracked questions", names.map((x) => n(L[x].prompts))],
  ["Model-only checks a month", names.map((x) => n(L[x].modelChecks))],
  ["Live web-search checks a month", names.map((x) => n(L[x].liveChecks))],
  ["AI product drafts a month", names.map((x) => n(L[x].aiDrafts))],
  ["Content drafts a month", names.map((x) => (L[x].contentDrafts ? n(L[x].contentDrafts) : no))],
  ["AI Readiness score and fix list", has(...names)],
  ["Structured data", has(...names)],
  ["llms.txt, agents.md and robots.txt checks", has(...names)],
  ["IndexNow updates", has(...names)],
  ["AI traffic and revenue", has(...names)],
  ["Competitors and sources in answers", has("Growth", "Pro")],
  ["Accuracy Guard", has("Growth", "Pro")],
  ["Content studio", has("Growth", "Pro")],
  ["Markets and languages", has("Pro")],
  ["ChatGPT product feed", has("Pro")],
  ["Priority support", has("Pro")],
];
const pfaq = [
  ["What counts as one check?", "One question, asked of every assistant on your plan. On Growth, a single check gets you four answers."],
  ["What's the difference between model-only and live checks?", "A model-only check asks the assistant without web search. A live check lets it search the web first, which is closer to what a shopper sees. Live checks cost more to run, so plans include fewer of them."],
  ["What are the limits during the trial?", `The trial lasts ${TRIAL_DAYS} days on any plan. It covers up to ${TRIAL_PROMPT_LIMIT} tracked questions, ${TRIAL_MODEL_CHECK_LIMIT} model-only checks, ${TRIAL_LIVE_CHECK_LIMIT} live checks and ${TRIAL_DRAFT_LIMIT} product drafts, plus ${TRIAL_CONTENT_LIMIT} content drafts on plans with Content studio.`],
  ["When do monthly limits reset?", "On the 1st of each month, UTC. Gemi warns you when you reach 80% of a limit."],
  ["How do I pay, switch or cancel?", "Shopify adds Gemi to your Shopify bill. Switch plans on the Plans page in the app. To cancel, uninstall Gemi from your Shopify admin."],
];
page({
  file: "pricing.html", title: `GemiGPT pricing: plans from $${Math.min(...PLANS.map((p) => p.priceUsd))} a month`,
  desc: `GemiGPT costs ${PLANS.map((p) => `$${p.priceUsd}`).join(", ").replace(/, ([^,]*)$/, " or $1")} a month, billed through Shopify. Every plan has a ${TRIAL_DAYS}-day free trial. Compare tracked questions, checks and AI drafts.`,
  jsonld: [faqLd(pfaq)],
  body: `<section class="page-head"><div class="wrap"><h1>GemiGPT pricing</h1><p>Three plans, each with a ${TRIAL_DAYS}-day free trial. Prices are in US dollars and billed through Shopify.</p></div></section>
<section class="wrap">
  ${planBoxes("h2")}
  <p class="status">Coming soon to the Shopify App Store. You'll start your trial from the app's listing there.</p>
  <p><a class="more" href="features.html">See what each feature does</a></p>
</section>
<section class="wrap">
  <h2>Compare plans</h2>
  <div class="table-scroll" tabindex="0" role="region" aria-label="Plan comparison">
  <table class="compare">
    <thead><tr><td></td>${PLANS.map((p) => `<th scope="col">${p.name}</th>`).join("")}</tr></thead>
    <tbody>
${rows.map(([l, c]) => `      <tr><th scope="row">${l}</th>${c.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("\n")}
    </tbody>
  </table>
  </div>
</section>
<section class="wrap split faq-section">
  <div><h2>Billing and limits</h2><p>Another billing question? <a href="support.html">Ask support</a>.</p></div>
  ${faqHtml(pfaq)}
</section>`,
});

/* ---------- Support ---------- */
const sfaq = [
  ["My score hasn't changed after I edited products", "Edits usually show up within a few minutes. To update the score straight away, open Gemi's home page and press Check again. See <a href=\"features.html#readiness\">how the score is worked out</a>."],
  ["How do I turn on structured data?", "On Gemi's home page, press Turn on structured data. Shopify's theme editor opens with Gemi's block switched on. Press Save there to finish."],
  ["An assistant doesn't name my store. What should I do first?", "Open the Fixes page and start at the top. Short descriptions and missing Shopify categories cost the most points. Then run a <a href=\"features.html#visibility\">live check</a> on that question. Assistants can take days or weeks to pick up changes."],
  ["The IndexNow key can't be reached", "This usually happens when the app's web address in your store was renamed, or the store is still password protected. Gemi pauses IndexNow while a password is on."],
  ["How do I undo an AI draft I applied?", "Undo it from the Fixes page. If the field was edited in Shopify after Gemi changed it, Gemi won't overwrite the newer text, so change it back in Shopify."],
  ["How do I cancel?", "Uninstall Gemi from Settings, then Apps, in your Shopify admin. Shopify stops the subscription, and Gemi deletes your store's data after Shopify's deletion request 48 hours later."],
];
page({
  file: "support.html", title: "GemiGPT support: setup, score and billing help", desc: "Email GemiGPT support, or read answers about your score, structured data, AI drafts, IndexNow and how to cancel the app in your Shopify admin.",
  jsonld: [faqLd(sfaq)],
  body: `<section class="page-head"><div class="wrap"><h1>GemiGPT support</h1><p>Email ${EMAIL} and include your store's <code>.myshopify.com</code> address. A screenshot of the problem helps too.</p></div></section>
<section class="wrap split faq-section">
  <div><h2>Common questions</h2></div>
  ${faqHtml(sfaq)}
</section>
<section class="wrap split">
  <div><h2>Privacy requests</h2></div>
  <div><p>To ask what Gemi holds about your store, or to have it deleted sooner, write to the same address. The <a href="privacy.html">privacy policy</a> explains what is kept and for how long.</p></div>
</section>`,
});

/* ---------- Legal ---------- */
const legal = (secs) => secs.map((s) => `  <h2>${esc(s.heading)}</h2>\n${s.paragraphs.map((p) => `  <p>${esc(p)}</p>`).join("\n")}${s.list ? `\n  <ul>\n${s.list.map((i) => `    <li>${esc(i)}</li>`).join("\n")}\n  </ul>` : ""}`).join("\n");
page({
  file: "privacy.html", title: "Privacy policy | Gemi for Shopify", desc: "What store and shopper information the GemiGPT Shopify app handles, why it needs it, who it is shared with, and how long it is kept.",
  body: `<section class="page-head"><div class="wrap"><h1>Privacy policy</h1><p>Last updated ${LEGAL_DATE}</p></div></section>
<div class="wrap prose">
${legal(privacyPolicy({ name: NAME, address: ADDRESS, email: EMAIL, hosting: HOSTING })).replaceAll(PRIVACY_UPDATED, LEGAL_DATE)}
  <h2>This website</h2>
  <p>This website sets no cookies and runs no analytics. It is hosted by Vercel, which may keep standard server logs, such as IP addresses, for security.</p>
</div>`,
});
const terms = [
  { heading: "The agreement", paragraphs: [`These terms apply when you install or use Gemi: ChatGPT Claude SEO AEO ("Gemi"), a Shopify app run by ${NAME}, ${ADDRESS}. By installing Gemi you accept them on behalf of the store you install it on. If you don't agree, don't install the app.`] },
  { heading: "What Gemi provides", paragraphs: ["Gemi checks your store's product data and setup, drafts content for you to review, asks AI assistants the questions you choose, and reports the results. The features and monthly limits of each plan are on the pricing page.", "We may change or improve features. If we remove a main feature from a plan you pay for, we'll tell you beforehand."] },
  { heading: "Trial, price and billing", paragraphs: [`Each plan starts with a ${TRIAL_DAYS}-day free trial, once per store. After that, Shopify charges the plan's monthly price to your Shopify bill until you cancel. Reinstalling the app doesn't start a new trial.`, "You can switch plans in the app and cancel at any time by uninstalling it. Shopify's billing rules decide how a charge is adjusted when you switch or cancel partway through a month. If we change a price, we'll tell you before it applies to you."] },
  { heading: "AI answers and drafts", paragraphs: ["Gemi reports what third-party AI assistants said at the time of a check. Those answers can be wrong, can change from one request to the next, and may differ from what a shopper sees.", "Drafts are written by AI and may contain mistakes. You decide what to publish, and you are responsible for the content in your store.", "We don't promise that any assistant or search engine will name, rank or link to your store, or that your sales will grow."] },
  { heading: "Using Gemi fairly", paragraphs: ["Don't use Gemi to break the law, to publish false or misleading content, to get around plan limits, to resell access, or to disrupt the service. Follow Shopify's own terms as well. We may suspend access for a store that does any of these."] },
  { heading: "Your content and data", paragraphs: ["Your store's content stays yours. You allow us to process it only to provide Gemi. The privacy policy explains what is kept, which services receive it and when it is deleted."] },
  { heading: "Other companies' services", paragraphs: ["Gemi depends on Shopify and on AI providers including OpenAI, Google, Anthropic and Perplexity. If one of them changes or stops a service, part of Gemi may stop working until we can adapt it."] },
  { heading: "Liability", paragraphs: ["Gemi is provided as it is, without a promise that it will always be available or free of errors. As far as the law allows, we aren't liable for lost profits, lost sales or other indirect losses, and our total liability is limited to what you paid for Gemi in the 12 months before the claim. Nothing in these terms limits liability that the law doesn't allow to be limited."] },
  { heading: "Ending the agreement", paragraphs: ["You can end it at any time by uninstalling Gemi. We may end it with reasonable notice, or at once if you seriously break these terms."] },
  { heading: "Changes and contact", paragraphs: [`If we change these terms, we'll post the new version here with a new date. Questions go to ${EMAIL}.`] },
];
page({
  file: "terms.html", title: "Terms of service | Gemi for Shopify", desc: "The terms for using the GemiGPT Shopify app: free trial, monthly billing through Shopify, AI drafts, your content, liability and how to cancel.",
  body: `<section class="page-head"><div class="wrap"><h1>Terms of service</h1><p>Last updated ${LEGAL_DATE}</p></div></section>
<div class="wrap prose">
${legal(terms).replace("the pricing page", 'the <a href="pricing.html">pricing page</a>').replace("The privacy policy", 'The <a href="privacy.html">privacy policy</a>')}
</div>`,
});
page({ file: "404.html", title: "Page not found | Gemi", desc: "This page doesn't exist.", body: `<section class="page-head tall"><div class="wrap"><h1>This page doesn't exist</h1><p>The address may have changed. Try <a href="index.html">the home page</a> or <a href="support.html">support</a>.</p></div></section>` });

/* ---------- SEO files ---------- */
writeFileSync(`${OUT}/sitemap.xml`, clean(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(UPDATED).map(([p, day]) => `  <url><loc>${DOMAIN}/${p}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`));
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap.xml\n`);
writeFileSync(`${OUT}/llms.txt`, clean(brand(`# Gemi

> ${WHAT}

Full app name: Gemi: ChatGPT Claude SEO AEO. Status: coming soon to the Shopify App Store.

Plans (US dollars a month, each with a ${TRIAL_DAYS}-day free trial, no free plan):
${PLANS.map((p) => `- ${p.name}: $${p.priceUsd}. ${p.summary}. ${n(L[p.name].prompts)} tracked questions on ${L[p.name].engines} AI assistants.`).join("\n")}

Gemi does not guarantee that an AI assistant will recommend a store.

## Pages

- [Features](${DOMAIN}/features.html): what each feature does and which plans include it
- [Pricing](${DOMAIN}/pricing.html): plan comparison, trial limits and billing
- [Support](${DOMAIN}/support.html): contact and common questions
- [Privacy policy](${DOMAIN}/privacy.html)
- [Terms of service](${DOMAIN}/terms.html)
`)));
writeFileSync(`${OUT}/.nojekyll`, "");

# Hox Infotech

Official website of **Hox Infotech Private Limited** — technology training and software
development. React + Vite, prerendered to static HTML, deployed on GitHub Pages.

**Live:** https://gokus369.github.io/Hox-Infotech/

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
npm run preview  # serve dist/ locally
```

`npm run build` runs three steps: the browser bundle, an SSR bundle, and
`prerender.js`, which renders the React tree into `dist/index.html`. The deployed
page therefore contains the full markup — crawlers, social scrapers and the
FAQ structured data don't depend on JavaScript running. React hydrates it on load.

Use `npm run build:spa` if you ever want the plain client-rendered build without
the prerender step.

## Folder structure

```
Hox-Infotech/
├── index.html                      # <head> (all SEO + JSON-LD) and the #root mount point
├── vite.config.js
├── prerender.js                    # bakes the React tree into dist/index.html
├── public/                         # copied to dist/ verbatim
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── site.webmanifest
│   ├── google1a136e479aacec80.html # Google Search Console token — do not delete
│   └── assets/images/
│       └── hox-infotech-logo.png   # logo, favicon, schema.org logo (360×360)
├── src/
│   ├── main.jsx                    # hydrates (prod) or renders (dev)
│   ├── entry-server.jsx            # render() used by prerender.js
│   ├── App.jsx                     # page composition, in document order
│   ├── data/
│   │   ├── site.js                 # all copy: nav, courses, sessions, features, footer…
│   │   └── faqs.jsx                # FAQ copy (mirrors the FAQPage JSON-LD)
│   ├── components/
│   │   ├── Header.jsx  Footer.jsx  SplashScreen.jsx
│   │   ├── WhatsAppWidget.jsx      # floating button + chat modal
│   │   ├── ScrollToTop.jsx  FeatureGroup.jsx  HighlightList.jsx  icons.jsx
│   │   └── sections/               # one file per page section
│   ├── hooks/                      # scroll reveal, scroll spy, tilt, media query…
│   ├── utils/                      # asset paths, WhatsApp links, scroll lock…
│   └── styles/styles.css           # all styles (design tokens in :root)
└── legacy/                         # the pre-React site, kept for reference
```

Editing copy usually means editing `src/data/site.js` — not JSX.

## Page sections

`#home` · `#courses` · `#live` · `#projects` · `#ai-tutor` · `#adodad` · `#services` ·
`#about` · `#faq`

## Deployment

The site can no longer be served from the repo root — it has a build step, and
`dist/` is what gets published. Pick **one** of these two routes; they need
different **Settings → Pages → Build and deployment → Source** values.

**Manual, from your machine:**

```bash
npm run deploy   # builds, then pushes dist/ to the gh-pages branch
```

Set the Pages source to **Deploy from a branch → `gh-pages` / (root)**.

**Automatic, on every push to `main`:** `.github/workflows/deploy.yml` builds and
publishes `dist/`. Set the Pages source to **GitHub Actions**. Delete the workflow
file if you'd rather deploy by hand.

`vite.config.js` uses a relative `base`, so the same `dist/` works from the repo
root, from `/Hox-Infotech/`, and from a custom domain with no rebuild.

## SEO notes

- Target keyword: **Hox / Hox Infotech**. Brand appears in `<title>`, meta description,
  keywords, the single `<h1>`, section headings, image alt text and the FAQ copy.
- Structured data (JSON-LD, in `<head>` of `index.html`): `EducationalOrganization` +
  `Organization`, `WebSite`, `WebPage`, `FAQPage`. Validate changes at
  https://search.google.com/test/rich-results
- The `FAQPage` schema **must** stay in sync with `src/data/faqs.jsx` — Google
  ignores (and can penalise) FAQ markup whose answers aren't on the page.
- `public/assets/images/hox-infotech-logo.png` is referenced by absolute URL from the
  JSON-LD and the sitemap. Keep it at that path.
- Only `https://gokus369.github.io/Hox-Infotech/` is canonical. Don't add
  `/index.html` to the sitemap; it's the same page and splits ranking signals.

### Still to do (off-page — these move the "Hox" ranking most)

1. Point a real domain (`hoxinfotech.com`) at the site and update every absolute URL
   in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
2. Verify the property in Google Search Console and submit `sitemap.xml`.
3. Create a Google Business Profile for Hox Infotech.
4. Create the real social profiles, then add them as a `sameAs` array on the
   `Organization` node in the JSON-LD (currently only Facebook and LinkedIn; the
   footer Twitter link is still a placeholder pointing at twitter.com).

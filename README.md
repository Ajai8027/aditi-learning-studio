# Aditi Learning Studio — landing page

Responsive, single-page implementation of the supplied Aditi Learning Studio design using semantic HTML5, CSS3 and vanilla ES6 JavaScript. No runtime dependencies and no server-side code.

## Files

- `index.html` — **self-contained** generated page: CSS, JavaScript and all images are embedded as data URIs
- `index.source.html` — readable, canonical HTML source using relative asset paths
- `styles.css` / `styles.min.css` — readable CSS source and minified production build
- `main.js` / `main.min.js` — readable JS source and minified production build
- `assets/` — original supplied SVG logo/icons and WebP hero image
- `tools/build-single-file.js` — zero-dependency generator for `index.html`
- `tools/build-preview-pdf.js` — optional QA tool that builds the PDF preview from screenshots (needs Playwright)
- `docs/TECHNICAL_SUMMARY.md` — component map, design system, QA summary
- `docs/BROWSER_COMPATIBILITY_LOG.csv` — actual test results
- `docs/screenshots/` — full-page screenshots at all tested viewports
- `docs/aditi-learning-studio-preview.pdf` — visual preview of desktop and mobile layouts
- `MOBILE_VIEW.txt` — instructions for viewing the site on a phone

## Why `index.html` is self-contained

Google Drive previews and shared single files often cannot resolve relative paths such as `assets/logo.svg`. `index.html` therefore embeds every stylesheet, script and image, so it renders the complete site on its own wherever HTML preview is supported.

**Edit `index.source.html`, `styles.css` and `main.js` — not `index.html` directly.** Regenerate after changes:

```bash
# 1. refresh minified builds with your preferred minifier, then:
node tools/build-single-file.js
```

To rebuild the PDF preview from the QA screenshots:

```bash
node tools/build-preview-pdf.js
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Viewing on mobile

Google Drive's mobile app shows `.html` files as raw source code, so use the hosted URL on a phone:

**https://aditi-learning-studio.vercel.app**

A two-page visual preview is also included at `docs/aditi-learning-studio-preview.pdf`. See `MOBILE_VIEW.txt`.

## Privacy

The registration form is a client-side demonstration. It does not send, store or log personal information. A successful submission only displays the supplied confirmation message in an in-page live region.

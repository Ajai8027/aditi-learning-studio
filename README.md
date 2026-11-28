# Aditi Learning Studio — landing page

Responsive, single-page implementation of the supplied Aditi Learning Studio design using semantic HTML5, CSS3 and vanilla ES6 JavaScript. No build step or external dependencies.

## Files

- `index.html` — page structure and content
- `styles.css` / `styles.min.css` — readable source and minified production CSS
- `main.js` / `main.min.js` — readable source and minified production JavaScript
- `assets/` — original supplied SVG logo/icons and WebP hero image
- `docs/TECHNICAL_SUMMARY.md` — component map, design system, QA summary
- `docs/BROWSER_COMPATIBILITY_LOG.csv` — actual test results
- `docs/screenshots/` — full-page screenshots at all tested viewports

`index.html` loads the minified production files. Edit the readable source files, then regenerate the minified versions before deployment.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Privacy

The registration form is a client-side demonstration. It does not send, store or log personal information. A successful submission only displays the supplied confirmation message in an in-page live region.

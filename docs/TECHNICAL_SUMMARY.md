# Aditi Learning Studio — Technical Summary

## Project

Single-page responsive landing page built from the supplied desktop/mobile design references and source copy. HTML5, CSS3 and vanilla ES6 JavaScript only — no framework, no build step, no backend.

Job ID: `zdapxLd1k939TjzmTb6f`.

## File map

| File | Purpose |
| --- | --- |
| `index.html` | Generated, fully self-contained page (CSS, JS and images embedded as data URIs) |
| `index.source.html` | Canonical readable HTML using relative asset paths |
| `styles.css` / `styles.min.css` | Readable BEM source and minified production CSS |
| `main.js` / `main.min.js` | Readable ES6 source and minified production JS |
| `tools/build-single-file.js` | Zero-dependency generator that produces `index.html` from the sources |
| `tools/build-preview-pdf.js` | QA tool that builds the two-page PDF preview from screenshots |
| `assets/` | Original supplied SVG logo/icons and WebP hero illustration |
| `docs/references/` | All supplied desktop/mobile PNG + SVG references and brand PNG/SVG sources, retained for QA |
| `docs/BROWSER_COMPATIBILITY_LOG.csv` | Actual browser QA results |
| `docs/screenshots/` | Full-page screenshots at every tested viewport |
| `docs/aditi-learning-studio-preview.pdf` | Two-page visual preview (1440px + 390px) for Drive/mobile viewing |
| `MOBILE_VIEW.txt` | Phone-viewing instructions and live URL |

The PNG references are used as visual QA ground truth. The page itself uses the original SVG logo/icons and WebP hero, as the technical specification requires.

## Section map

- **Header** — logo, desktop navigation, accessible mobile toggle (`aria-expanded`, `aria-controls`). Closes on link selection, Escape and outside click.
- **Hero `#home`** — eyebrow, H1, description, CTAs and the WebP illustration with explicit HTML dimensions.
- **Programs `#programs`** — three article cards with original icons and exact copy. “Learn more” preselects the matching form option via `data-program`.
- **Benefits `#benefits`** — compact three-item strip derived only from supplied hero claims. It exists solely to give the navigation target a meaningful destination; no benefits artwork was supplied.
- **Registration `#register`** — labelled form, inline `aria-describedby` errors, `aria-invalid` state, optional phone hint, consent checkbox, `aria-live` status region and privacy notice.
- **FAQ `#faq`** — two always-visible article cards with the exact supplied questions and answers.
- **Footer** — exact supplied footer text.

Where the mobile SVG used shortened copy, `CONTENT_AND_DESIGN.md` was treated as the source of truth.

## Design system

- Colours: navy `#132B3A`, teal `#0C8077`, mint `#DDF2D7`, gold `#F6B55B`, background `#F5F9F8`, muted text `#607382`.
- Font: Arial/system sans-serif, weights 400/600/700. Measured rendered headings: 58/42/28px desktop and 32/25/19px mobile.
- Buttons: minimum 48px high. Content width: 1312px. Gutters: 15px mobile, 24px tablet, 64px desktop.
- Breakpoints: base, 768px, 1100px. Flexbox for navigation/buttons; CSS Grid for hero, cards and form fields.

## Reference alignment pass

The first build rendered the hero image at 566×640 / 322×215 because the HTML `height="640"` attribute overrode the CSS `aspect-ratio`. `object-fit:cover` then cropped the illustration and inflated every following section.

Fixes applied:

- Global `height:auto` plus an explicit `.hero__image` override, so the 3:2 WebP renders uncropped while retaining width/height attributes for layout stability.
- Desktop hero columns aligned to the reference top edge (`align-items:start`, `70px 40px` padding) instead of being vertically centred.
- Mobile hero padding/gap tuned to the 390px reference (`36px 19px 38px`, `12px` gap).
- Section, card, form, FAQ and footer spacing reduced; benefits compacted into a slim strip.

| Landmark | Reference | Before | After |
| --- | ---: | ---: | ---: |
| Desktop hero panel | y136, h580 | y137, h752 | y137, h580 |
| Desktop hero image | y207, 566×377 | y238, 566×640 (cropped) | y207, 566×377 |
| Desktop program cards | y893 | y1099 | y894 |
| Mobile hero panel | y99, h605 | y96, h1020 | y96, h605 |
| Mobile hero image | y447, 307×205 | y452, 322×640 (cropped) | y448, 322×215 |
| Mobile program cards | y792 | y1276 | y813 |
| Total page height (1440 / 390) | 2180 / 2350 | 3007 / 3414 | 2478 / 2536 |

Remaining height difference is the compact benefits strip plus small browser font-rendering differences; all required copy is preserved.

## Form and privacy

| Field | Rule |
| --- | --- |
| Full name | Required; at least 2 non-space characters after trimming |
| Email | Required; basic RFC-style pattern |
| Program | Required; one of the three supplied options |
| Phone | Optional; accepts `+91`, spaces, hyphens, then requires `[6-9]` + 9 digits |
| Consent | Required checkbox |

Errors use `textContent`, sit beside each field, are linked with `aria-describedby`, and are summarised in an `aria-live` region. The first invalid field receives focus. A valid submit resets the form and shows only the supplied confirmation text; focus moves to the status region. There are no network calls, analytics, cookies or storage of personal data.

## Code quality

- `main.js` uses modern ES6 `const`/`let`, small named functions, a field registry and a validation rule map. No `innerHTML`, no global leaks.
- `styles.css` uses BEM naming, design tokens, section comments and mobile-first media queries. A comment documents the image-height override.
- Minified production files are regenerated from the readable sources; screenshots and QA logs are versioned in `docs/`.

## Browser QA summary

Automated checks from `file://` with Playwright 1.65.1 on Windows.

| Browser | Version | Status | Evidence |
| --- | --- | --- | --- |
| Microsoft Edge (Chromium-based) | 158.0.4370.45 | TESTED — 7 viewports, menu, keyboard, form, anchors, image ratios, console | `docs/screenshots/edge-*.png` |
| Mozilla Firefox | 159.0 | TESTED — 7 viewports, menu, keyboard, form, image ratios, console | `docs/screenshots/firefox-*.png` |
| Google Chrome | Not installed | NOT_TESTED | — |
| Apple Safari | Not available on Windows | NOT_TESTED | — |

Full results are in `docs/BROWSER_COMPATIBILITY_LOG.csv` (including `QA-S01`–`QA-S04` for the self-contained build and `QA-L01`–`QA-L08` for live checks). Edge is reported as Edge, not Chrome; Chrome-specific behaviour remains unverified.

## Self-contained build and mobile viewing

`index.html` is generated from `index.source.html` by `tools/build-single-file.js`. It inlines `styles.min.css`, `main.min.js` and all six asset references as base64 data URIs. The script is moved to the end of `<body>` so the DOM exists before it runs. Output is ~48.8 KB with no external requests.

Verification:

- Every embedded data URI decodes byte-for-byte (SHA-256) to the corresponding file in `assets/`.
- Full-page screenshots of the generated file and the source file are **pixel-identical** at 390px and 1440px in Edge.
- Menu, validation, preselection, confirmation, keyboard order and no-overflow checks still pass in Edge and Firefox.

Google Drive's mobile app renders `.html` files as raw source; this cannot be overridden from inside the page. `MOBILE_VIEW.txt` points phone users to the hosted URL, and `docs/aditi-learning-studio-preview.pdf` (two pages: 1440px desktop and 390px mobile) provides a Drive-friendly visual preview.

## Published URLs

- **Private source repository:** https://github.com/Ajai8027/aditi-learning-studio
- **Live production preview:** https://aditi-learning-studio.vercel.app
- **Vercel project:** `ajaikarthicks-projects/aditi-learning-studio`
- **Live QA:** HTTP 200, no overflow, all images loaded, menu and form pass, zero console/HTTP errors in Edge and Firefox at 390px and 1440px. No reviewer collaborator was added to the private repo.

## Running the project

Open `index.html` directly or serve the folder with `npx serve .`. Deploy the project root as a static site on Netlify/Vercel. No build step is required. To make changes, edit `styles.css`/`main.js` and regenerate the minified files.

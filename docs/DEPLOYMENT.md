# Deployment Record

**Job ID:** `zdapxLd1k939TjzmTb6f`

## Source repository

- URL: https://github.com/Ajai8027/aditi-learning-studio
- Visibility: **Private**
- Default branch: `main`
- Commits:
  - `aa4a203` — Build responsive Aditi Learning Studio landing page
  - `226996b` — Add SVG favicon to prevent 404 on deployment
  - `5d62256` — Document originality audit, deployment URLs and live QA
- Reviewer collaborator: not added (username was not supplied).

## Live preview

- Production URL: https://aditi-learning-studio.vercel.app
- Deployment URL: https://aditi-learning-studio-dlsl2qgft-ajaikarthicks-projects.vercel.app
- Vercel project: `ajaikarthicks-projects/aditi-learning-studio`
- Deployment method: Vercel CLI static-site deployment, connected to the GitHub repo.
- No build command is required; the repository root is the publish directory.
- `index.html` is a generated self-contained file (`node tools/build-single-file.js`); Vercel serves it directly.

## Live verification

Checked after the final deployment with Playwright 1.65.1:

| Browser | Version | Viewports | Result |
| --- | --- | --- | --- |
| Microsoft Edge (Chromium-based) | 158.0.4370.45 | 390px, 1440px | HTTP 200; no overflow; all images loaded; menu opens/closes; 4 empty-form errors; valid confirmation shown; 0 console errors; 0 HTTP errors |
| Mozilla Firefox | 159.0 | 390px, 1440px | Same as above |
| Google Chrome | Not installed | — | NOT_TESTED |
| Apple Safari | Not available on Windows | — | NOT_TESTED |

Local screenshots are in `docs/screenshots/`. Live checks are logged as `QA-L01`–`QA-L04` in `docs/BROWSER_COMPATIBILITY_LOG.csv`.

## Publishing notes

- No secrets, tokens or personal form data are included in the repository.
- The originality audit is in `docs/ORIGINALITY_AUDIT.md`.
- Google Drive folder submission was not performed; access was not provided in this session.
- Mobile fallback: `MOBILE_VIEW.txt` (hosted URL) and `docs/aditi-learning-studio-preview.pdf` (desktop + mobile screenshots). Drive mobile shows `.html` as source, so the hosted URL is required for a live view on a phone.

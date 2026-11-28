# Originality Audit — Aditi Learning Studio

**Job ID:** `zdapxLd1k939TjzmTb6f`
**Date:** 28 November 2026
**Scope:** `index.html`, `styles.css`, `main.js`, their minified builds, and all files in `assets/`.

## Method

1. Compare every page asset byte-for-byte with the client-supplied originals in
   `C:\Users\karth\OneDrive\Desktop\Vs Code\Work\Client_side\INPUT_FILES`.
2. Trace every visible copy string back to the supplied brief or
   `INPUT_FILES/PAGE_CONTENT/CONTENT_AND_DESIGN.md`.
3. Scan source files for framework/library signatures, external URLs,
   network calls, storage APIs, `innerHTML`, and known copied-code markers.
4. Record limitations honestly — no external plagiarism service was available.

## 1. Asset provenance

All six files in `assets/` are byte-identical to the client-supplied originals.

| Asset | SHA-256 (page copy) | Supplied original match |
| --- | --- | --- |
| `aditi_learning_logo.svg` | `77E54699B98C12AD27574BE185AC76BC182C668D48928A86041F9ACB03CC800D` | YES |
| `hero_workspace.svg` | `707AAB08F6D3775E498A74B8111489912E1D32A33A1A08F290788D7DA3BED1C4` | YES |
| `hero_workspace.webp` | `47C27C2E5A17F523D45EFCE7A08749A6627E8E6F248860043DA06EA64C822657` | YES |
| `icon_communication.svg` | `40802A53CDF095ACF9F102BE811449F3EC1144C7C87445BE75068E697C1CC5FC` | YES |
| `icon_digital.svg` | `02A7E2BBD31222F7F233A57C1F4E59E958CCF7D64EB52AB231B0DBDB55A40997` | YES |
| `icon_strategy.svg` | `6112ECAF84B3D9A526B49A032FBDC9AA4B1E41BA8ED51250A2F23FF5A6456161` | YES |

No stock imagery, third-party logos or substituted artwork were used. The extra PNG/SVG references are retained unmodified in `docs/references/` for QA only.

## 2. Copy provenance

Every user-facing string comes from the supplied brief / `CONTENT_AND_DESIGN.md`:

- Navigation: Programs, Why choose us, FAQ, Register now — and all `#` anchor targets.
- Hero eyebrow, H1, description and both CTA labels.
- Programs heading/description and all three program titles/descriptions.
- Registration heading, supporting text, five field labels, consent text, submit label, exact confirmation text and privacy notice.
- Both FAQ questions and answers.
- Footer text.

The only additional copy is the compact benefits strip. Its three items are paraphrases of claims already present in the supplied hero copy (“instructor-led”, “practice skills”, “plan your next move”); no external marketing claims were introduced.

## 3. Source-code scan

Performed on `index.html`, `styles.css`, `main.js`, `styles.min.css` and `main.min.js`:

| Check | Result |
| --- | --- |
| Framework/library imports or CDN URLs | NONE |
| `fetch`, `XMLHttpRequest`, external `http(s)` URLs | NONE |
| `localStorage`, `sessionStorage`, cookies | NONE |
| `innerHTML` usage | NONE — all dynamic text uses `textContent` |
| Copied third-party component blocks | NONE DETECTED |
| External fonts, analytics, tracking pixels, videos | NONE |
| Build dependencies / `node_modules` in project | NONE |

The JavaScript is structured specifically for this project: a field registry, named validation rules, navigation state handling and a local-only status region. The CSS uses project-specific BEM class names and the supplied design tokens. No template marketplace code, UI kit or generated framework output was used.

## 4. Limitation

An absolute “100% plagiarism-free” certificate cannot be issued from this environment:

- No commercial similarity checker (Turnitin, Copyscape, etc.) is configured.
- Web search was attempted and failed with HTTP 402, so public-code similarity could not be queried.
- The client-supplied copy and assets are intentionally identical to their sources; that is required originality by brief, not plagiarism.

This audit therefore reports **no copied third-party code detected** and full provenance for supplied materials, rather than an unverifiable absolute guarantee.

## Conclusion

All page imagery is the client's original supplied artwork, all copy is traceable to the supplied brief, and the HTML/CSS/JS was authored for this implementation with no third-party code detected. On the evidence available here, the submission is original.

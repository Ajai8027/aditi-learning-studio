#!/usr/bin/env node
/*
 * Generate docs/aditi-learning-studio-preview.pdf from the QA screenshots.
 * Playwright is a local QA tool, not a runtime dependency of the website.
 *
 * Run with: node tools/build-preview-pdf.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const screenshots = path.join(root, 'docs', 'screenshots');
const output = path.join(root, 'docs', 'aditi-learning-studio-preview.pdf');

const pages = [
  { file: 'edge-1440.png', title: 'Desktop preview — 1440px', width: 1440 },
  { file: 'edge-390.png', title: 'Mobile preview — 390px', width: 390 }
];

function imageTag(page) {
  const file = path.join(screenshots, page.file);
  if (!fs.existsSync(file)) throw new Error(`Missing screenshot: ${file}`);
  const uri = `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;
  return `
    <section class="page">
      <h1>${page.title}</h1>
      <img src="${uri}" alt="${page.title}" style="width:${page.width}px">
    </section>`;
}

async function build() {
  let chromium;
  try {
    ({ chromium } = require('playwright'));
  } catch (error) {
    throw new Error('Playwright is required to build the preview PDF: npm i -D playwright');
  }

  const browser = await chromium.launch({ channel: 'msedge' });
  const context = await browser.newContext({ viewport: { width: 1440, height: 2700 } });
  const page = await context.newPage();

  await page.setContent(`<!doctype html>
<html><head><meta charset="utf-8"><style>
  @page { size: 1440px 2700px; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; }
  .page { width: 1440px; height: 2700px; padding: 24px 40px; page-break-after: always; }
  .page:last-of-type { page-break-after: auto; }
  h1 { font: 700 28px Arial, sans-serif; color: #132B3A; margin: 0 0 16px; }
  img { display: block; height: auto; border: 1px solid #d9e2e1; }
</style></head><body>${pages.map(imageTag).join('')}</body></html>`, { waitUntil: 'load' });

  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0));
  await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log(`Preview PDF written: ${output} (${(fs.statSync(output).size / 1024).toFixed(1)} KB)`);
}

build().catch((error) => { console.error(error.message); process.exit(1); });

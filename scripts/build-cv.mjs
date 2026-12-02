// Renders cv/cv.html to public/cv/guillem-vila-cv-{es,en}.pdf (A4, one page).
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const src = pathToFileURL(resolve('cv/cv.html')).href;
const browser = await chromium.launch();
const page = await browser.newPage();

for (const lang of ['es', 'en']) {
  await page.goto(`${src}?lang=${lang}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => {
    const body = document.body.getBoundingClientRect();
    const limit = body.bottom - parseFloat(getComputedStyle(document.body).paddingBottom);
    return Math.round(Math.max(...[...document.querySelectorAll('section')].map((el) => el.getBoundingClientRect().bottom)) - limit);
  });
  if (overflow > 0) console.warn(`[${lang}] content overflows the A4 page by ${overflow}px`);
  const out = `public/cv/guillem-vila-cv-${lang}.pdf`;
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.argv.includes('--png')) await page.screenshot({ path: `.playwright-mcp/cv-${lang}.png`, fullPage: true });
  console.log(`wrote ${out}`);
}
await browser.close();

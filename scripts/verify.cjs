// ponytail: quick visual verification of the portfolio site
const { chromium } = require('C:/Users/vinayak.DESKTOP-OUHVD1B/Desktop/ayushman/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, 'verify-out');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, '1-hero.png') });

  for (const [sel, name] of [['#work', '2-work'], ['#services', '3-services'], ['#process', '4-process']]) {
    await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ behavior: 'instant', block: 'start' }), sel);
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
  }

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(OUT, '5-cta.png') });
  await browser.close();
  console.log('done');
})();

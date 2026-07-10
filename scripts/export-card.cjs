// ponytail: export business card to PDF (print w/ bleed), PNG, JPG
const { chromium } = require('C:/Users/vinayak.DESKTOP-OUHVD1B/Desktop/ayushman/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'public', 'business-card');
fs.mkdirSync(OUT, { recursive: true });
const fileUrl = 'file:///' + path.resolve(__dirname, 'business-card.html').split(path.sep).join('/');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 3 });
  const p = await ctx.newPage();
  await p.goto(fileUrl, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);

  // hi-res PNG + JPG per side
  for (const side of ['front', 'back']) {
    const el = p.locator('#' + side);
    await el.screenshot({ path: path.join(OUT, `card-${side}.png`) });
    await el.screenshot({ path: path.join(OUT, `card-${side}.jpg`), type: 'jpeg', quality: 95 });
  }

  await b.close();
  console.log('png+jpg done');
})();

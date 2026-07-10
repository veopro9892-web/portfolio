// ponytail: one-off render of business card to PNGs
const { chromium } = require('C:/Users/vinayak.DESKTOP-OUHVD1B/Desktop/ayushman/node_modules/playwright-core');
const path = require('path');

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 2 })).newPage();
  const file = 'file:///' + path.resolve(__dirname, 'business-card.html').split(path.sep).join('/');
  await p.goto(file, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  await p.locator('#front').screenshot({ path: path.join(__dirname, 'verify-out', 'card-front.png') });
  await p.locator('#back').screenshot({ path: path.join(__dirname, 'verify-out', 'card-back.png') });
  await b.close();
  console.log('done');
})();

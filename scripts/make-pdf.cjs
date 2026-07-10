// ponytail: build print-ready PDF (3.5x2in + 0.125in bleed) from card renders
const { chromium } = require('C:/Users/vinayak.DESKTOP-OUHVD1B/Desktop/ayushman/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'public', 'business-card');
const tpl = fs.readFileSync(path.join(__dirname, 'card-print.html'), 'utf8');
const toUrl = (f) => 'file:///' + path.join(OUT, f).split(path.sep).join('/');
const html = tpl.replace('FRONT', toUrl('card-front.png')).replace('BACK', toUrl('card-back.png'));
const tmp = path.join(__dirname, '_print.tmp.html');
fs.writeFileSync(tmp, html);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file:///' + tmp.split(path.sep).join('/'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await p.pdf({
    path: path.join(OUT, 'elevate-business-card-print.pdf'),
    width: '3.75in',
    height: '2.25in',
    printBackground: true,
    pageRanges: '1-2',
  });
  await b.close();
  fs.unlinkSync(tmp);
  console.log('pdf done');
})();

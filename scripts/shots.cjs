// ponytail: one-off screenshot capture of ayushman app for portfolio case study
const { chromium } = require('C:/Users/vinayak.DESKTOP-OUHVD1B/Desktop/ayushman/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'public', 'work', 'ayushman');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:3000';

async function shot(page, name, opts = {}) {
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: !!opts.full });
  console.log('shot:', name);
}

async function login(page, email) {
  await page.goto(BASE + '/login', { waitUntil: 'networkidle' });
  await page.fill('input[name="identifier"]', email);
  await page.fill('input[name="password"]', 'Password123!');
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard|patient|doctor|admin|nurse|driver/, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2000);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // public site
  for (const [route, name] of [['/', 'home'], ['/doctors', 'doctors'], ['/services', 'services'], ['/video-consultation', 'video-consult'], ['/home-healthcare', 'home-healthcare']]) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' }).catch(() => {});
    await shot(page, name);
  }
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await shot(page, 'home-full', { full: true });

  // dashboards
  const roles = [
    ['patient@ayushman.test', 'dash-patient'],
    ['dr.sharma@ayushman.test', 'dash-doctor'],
    ['admin@ayushman.test', 'dash-admin'],
  ];
  for (const [email, name] of roles) {
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const p = await c.newPage();
    await login(p, email);
    await shot(p, name);
    await c.close();
  }

  // mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
  const mp = await m.newPage();
  await mp.goto(BASE + '/', { waitUntil: 'networkidle' });
  await shot(mp, 'home-mobile');
  await m.close();

  await browser.close();
})();

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {
  chromium,
} = require('c:/Users/BraveMgmt/Desktop/CLIENT_APS/D-PLUG Enterprises/node_modules/playwright-core');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'artifacts', 'qa');
fs.mkdirSync(OUT, { recursive: true });

const CHROME =
  'C:/Users/BraveMgmt/AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const VIEWPORTS = [
  { w: 320, h: 700 },
  { w: 360, h: 800 },
  { w: 390, h: 844 },
  { w: 414, h: 896 },
  { w: 768, h: 1024 },
  { w: 1024, h: 768 },
  { w: 1280, h: 800 },
  { w: 1440, h: 900 },
];

(async () => {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    let filePath = path.join(DIST, rel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const URL = `http://127.0.0.1:${port}`;

  const report = {
    viewports: [],
    fontsLoaded: [],
    brokenImages: [],
    consoleErrors: [],
    pageErrors: [],
    externalRequests: [],
    checks: {},
  };

  try {
    const browser = await chromium.launch({
      headless: true,
      executablePath: CHROME,
      timeout: 45000,
      args: ['--disable-dev-shm-usage', '--no-sandbox'],
    });

    const deskCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await deskCtx.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') report.consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => report.pageErrors.push(e.message));
    page.on('request', (req) => {
      const u = req.url();
      if (u.startsWith('http') && !u.startsWith(URL)) report.externalRequests.push(u);
    });

    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
                setTimeout(resolve, 4000);
              }),
        ),
      );
    });
    await page.waitForTimeout(300);

    report.fontsLoaded = await page.evaluate(() =>
      [...document.fonts]
        .filter((f) => f.status === 'loaded')
        .map((f) => `${f.family}:${f.weight}`),
    );
    report.brokenImages = await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.alt || img.src),
    );
    report.checks.imgCount = await page.evaluate(() => document.querySelectorAll('img').length);
    report.checks.h1Count = await page.evaluate(() => document.querySelectorAll('h1').length);

    await page.screenshot({
      path: path.join(OUT, 'desktop-1440-hero.png'),
      fullPage: false,
      timeout: 60000,
    });
    await page.screenshot({
      path: path.join(OUT, 'desktop-1440-full.png'),
      fullPage: true,
      timeout: 60000,
      animations: 'disabled',
    });

    await page.locator('#swap').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, 'desktop-1440-swap.png'), fullPage: false });

    await page.locator('#catalog').scrollIntoViewIfNeeded();
    await page.getByRole('heading', { name: 'iPhone 18 Pro', exact: true }).click();
    await page.waitForTimeout(300);
    await page.getByRole('dialog').getByRole('button', { name: 'Burgundy' }).click();
    await page.getByRole('dialog').getByRole('button', { name: '512GB' }).click();
    await page.waitForTimeout(250);
    const modalText = await page.getByRole('dialog').innerText();
    report.checks.modalShows512Price = modalText.includes('₦2,950,000');
    await page.screenshot({
      path: path.join(OUT, 'desktop-1440-modal-iphone18.png'),
      fullPage: false,
    });

    await page.getByRole('dialog').getByRole('button', { name: 'Add to Bag' }).click();
    await page.waitForTimeout(250);

    await page
      .getByRole('button', { name: /Add Apple 20W USB-C Power Adapter to inquiry bag/i })
      .first()
      .click();
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Open inquiry bag \(2 items\)/i }).click();
    await page.waitForTimeout(300);
    const bagText = await page.getByRole('dialog').innerText();
    report.checks.bagTotalOk = bagText.includes('₦2,985,000');
    await page.screenshot({ path: path.join(OUT, 'desktop-1440-bag.png'), fullPage: false });

    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    report.checks.escapeClosesDialog = (await page.getByRole('dialog').count()) === 0;

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.w, height: vp.h });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      const overflowPx = await page.evaluate(() =>
        Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      );
      report.viewports.push({ ...vp, overflowPx, ok: overflowPx === 0 });
    }
    await deskCtx.close();

    const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mob = await mobCtx.newPage();
    await mob.goto(URL, { waitUntil: 'networkidle' });
    await mob.evaluate(async () => {
      await document.fonts.ready;
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
                setTimeout(resolve, 4000);
              }),
        ),
      );
    });
    await mob.waitForTimeout(250);
    await mob.screenshot({
      path: path.join(OUT, 'mobile-390-hero.png'),
      fullPage: false,
      timeout: 60000,
    });
    await mob.screenshot({
      path: path.join(OUT, 'mobile-390-full.png'),
      fullPage: true,
      timeout: 60000,
      animations: 'disabled',
    });
    await mobCtx.close();

    const narrowCtx = await browser.newContext({ viewport: { width: 320, height: 700 } });
    const narrow = await narrowCtx.newPage();
    await narrow.goto(URL, { waitUntil: 'networkidle' });
    await narrow.evaluate(() => document.fonts.ready);
    await narrow.waitForTimeout(250);
    await narrow.screenshot({
      path: path.join(OUT, 'mobile-320-hero.png'),
      fullPage: false,
      timeout: 60000,
    });
    await narrowCtx.close();

    await browser.close();
  } finally {
    server.close();
    fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  }
})();

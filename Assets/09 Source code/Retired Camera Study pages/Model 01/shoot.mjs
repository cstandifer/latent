// Renders stills of index.html in headless Chrome. Usage: node shoot.mjs <outdir> <job,job,...>
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const sharp = require('sharp');

const out = process.argv[2] || 'shots';
const jobs = (process.argv[3] || 'page').split(',');
fs.mkdirSync(out, { recursive: true });
const root = path.resolve('.');
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('[console]', m.type(), m.text()); });
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.route('**/*', route => {
  const url = route.request().url();
  if (url.startsWith(CDN)) {
    const f = path.join(root, 'node_modules/three', url.slice(CDN.length));
    return route.fulfill({ body: fs.readFileSync(f), contentType: 'text/javascript' });
  }
  if (url.startsWith('http://local/')) {
    return route.fulfill({ body: fs.readFileSync(path.join(root, 'index.html')), contentType: 'text/html' });
  }
  return route.abort();
});
await page.goto('http://local/index.html');
await page.waitForFunction(() => window.cam01, null, { timeout: 60000 });
await page.waitForTimeout(800);

const save = async (name, res) => {
  fs.mkdirSync(path.join(out, 'transparent'), { recursive: true });
  fs.writeFileSync(path.join(out, 'transparent', name), Buffer.from(res.transparent.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(out, name), Buffer.from(res.flat.split(',')[1], 'base64'));
};
for (const job of jobs) {
  if (job === 'page') { await page.screenshot({ path: path.join(out, 'page.png') }); continue; }
  // job format: name:body:accent:view:w:h:zoom
  const [name, body, accent, view, w, h, zoom] = job.split(':');
  const url = await page.evaluate(([body, accent, view, w, h, zoom]) => {
    window.cam01.set({ color: body, button: accent });
    return window.cam01.still(+w, +h, view, +zoom || 1);
  }, [body, accent, view, w || 1600, h || 1200, zoom || 1]);
  await save(name + '.png', url);
}
await browser.close();
console.log('done', jobs.length);

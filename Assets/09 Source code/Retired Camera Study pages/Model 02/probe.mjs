// Close-up frames of the live (non-still) render from several orbit positions.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const out = process.argv[2]; const frames = JSON.parse(process.argv[3]);
fs.mkdirSync(out, { recursive: true });
const root = path.resolve('.'), CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.route('**/*', route => {
  const url = route.request().url();
  if (url.startsWith(CDN)) return route.fulfill({ body: fs.readFileSync(path.join(root, 'node_modules/three', url.slice(CDN.length))), contentType: 'text/javascript' });
  if (url.startsWith('http://local/')) return route.fulfill({ body: fs.readFileSync(path.join(root, 'index.html')), contentType: 'text/html' });
  return route.abort();
});
await page.goto('http://local/index.html');
await page.waitForFunction(() => window.cam02, null, { timeout: 60000 });
await page.waitForTimeout(600);
for (const [name, ...a] of frames) {
  if (typeof a[a.length - 1] === 'string') { const js = a.pop(); await page.evaluate(js); }
  const url = await page.evaluate(a => window.cam02.frame(...a), a);
  fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close(); console.log('done');

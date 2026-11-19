// Renders stills from the Latent cameras page. Usage: node shoot.mjs <outdir> <job,job,...>
// job: model:name:optsJSON-key=value;...:view  e.g. 01:Model 01 butter three-quarter:color=butter:hero
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const out = process.argv[2]; const jobs = process.argv[3].split(',');
const root = path.resolve('.'); const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.route('**/*', route => {
  const url = route.request().url();
  if (url.startsWith(CDN)) return route.fulfill({ body: fs.readFileSync(path.join(root, 'node_modules/three', url.slice(CDN.length))), contentType: 'text/javascript' });
  if (url.startsWith('http://local/')) return route.fulfill({ body: fs.readFileSync(path.join(root, 'export.html')), contentType: 'text/html' });
  return route.abort();
});
await page.goto('http://local/index.html#02');
await page.waitForFunction(() => window.cam01 && window.cam02, null, { timeout: 120000 });
await page.waitForTimeout(1500);
fs.mkdirSync(path.join(out, 'flat'), { recursive: true }); fs.mkdirSync(path.join(out, 'transparent'), { recursive: true });
for (const job of jobs) {
  const [model, name, kv, view] = job.split(':');
  const opts = Object.fromEntries(kv.split(';').map(p => p.split('=')));
  const res = await page.evaluate(([model, opts, view]) => {
    const c = model === '01' ? window.cam01 : window.cam02;
    c.set(opts); return c.still(2400, 1800, view, 1);
  }, [model, opts, view]);
  fs.writeFileSync(path.join(out, 'flat', name + '.png'), Buffer.from(res.flat.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(out, 'transparent', name + '.png'), Buffer.from(res.transparent.split(',')[1], 'base64'));
  console.log('ok', name);
}
await browser.close();

// Builds labelled contact sheets from rendered stills.
import { createRequire } from 'module';
import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const sharp = require('sharp');
const [,, dir, outFile, cols, ...cells] = process.argv; // cells: file|label
const CW = 1000, CH = 750, PAD = 0, n = +cols, rows = Math.ceil(cells.length / n);
const esc = t => t.replace(/&/g, '&amp;');
const labels = cells.map((c, i) => {
  const [, label] = c.split('|'); const x = (i % n) * CW + 44, y = Math.floor(i / n) * CH + 70;
  return `<text x="${x}" y="${y}" font-family="Helvetica, Arial, DejaVu Sans, sans-serif" font-size="30" fill="#1c1c1a">${esc(label)}</text>`;
}).join('');
const lines = [];
for (let c = 1; c < n; c++) lines.push(`<rect x="${c * CW}" y="0" width="1.5" height="${rows * CH}" fill="#d2cfc8"/>`);
for (let r = 1; r < rows; r++) lines.push(`<rect x="0" y="${r * CH}" width="${n * CW}" height="1.5" fill="#d2cfc8"/>`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${n * CW}" height="${rows * CH}">${lines.join('')}${labels}</svg>`;
const comps = await Promise.all(cells.map(async (c, i) => ({
  input: await sharp(path.join(dir, c.split('|')[0])).resize(CW, CH).toBuffer(),
  left: (i % n) * CW, top: Math.floor(i / n) * CH,
})));
await sharp({ create: { width: n * CW, height: rows * CH, channels: 3, background: '#eceae5' } })
  .composite([...comps, { input: Buffer.from(svg), left: 0, top: 0 }]).png().toFile(outFile);
console.log('wrote', outFile);

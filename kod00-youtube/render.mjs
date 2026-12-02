// Renders the KOD 00 YouTube assets from templates.html with headless Chromium.
// usage: node render.mjs   (run from this folder)
import {createRequire} from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const {chromium} = createRequire(import.meta.url)('playwright');

const root = process.cwd();
const types = {'.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf'};
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p)) return res.writeHead(404).end();
  res.writeHead(200, {'Content-Type': types[path.extname(p)] || 'application/octet-stream'});
  fs.createReadStream(p).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}/templates.html`;

const jobs = [
  ['banner', 2560, 1440, 'out/banner.png'],
  ['avatar', 800, 800, 'out/profile.png'],
  ['watermark', 300, 300, 'out/watermark.png', true],
  ['playlist', 1280, 720, 'out/playlist-sehir-sarkilari.png'],
  ['thumb&img=src/cover-istanbul-CcRwfSfo.jpg&code=34&city=İSTANBUL&song=Yedi Tepe&accent=%23F52AB6&pos=70%25 center', 1280, 720, 'out/thumb-34-istanbul.png'],
  ['thumb&img=src/stills/ankara.jpg&code=06&city=ANKARA&song=Ayaz ve Neon&accent=%2322d3ee&pos=80%25 center', 1280, 720, 'out/thumb-06-ankara.png'],
  ['thumb&img=src/stills/izmir.jpg&code=35&city=İZMİR&song=Kordon\'da Barut&accent=%23E4B750&pos=80%25 center', 1280, 720, 'out/thumb-35-izmir.png'],
  ['thumb&img=src/stills/adana.jpg&code=01&city=ADANA&song=Sıfır Bir Ateşi&accent=%23EE0F1F&pos=80%25 center', 1280, 720, 'out/thumb-01-adana.png'],
];

const browser = await chromium.launch();
for (const [kind, w, h, out, transparent] of jobs) {
  const page = await browser.newPage({viewport: {width: w, height: h}});
  await page.goto(`${base}?kind=${kind}`);
  await page.waitForFunction(() => window.__ready, null, {timeout: 60000});
  await page.screenshot({path: out, omitBackground: Boolean(transparent), clip: {x: 0, y: 0, width: w, height: h}});
  await page.close();
  console.log('wrote', out);
}
// safe-area guide drawn over the finished banner
{
  const page = await browser.newPage({viewport: {width: 2560, height: 1440}});
  await page.goto(`${base}?kind=banner-guide`);
  await page.waitForFunction(() => window.__ready, null, {timeout: 60000});
  await page.screenshot({path: 'out/banner-safe-area-check.png'});
  console.log('wrote out/banner-safe-area-check.png');
}
await browser.close();
server.close();

// Usage: node render.mjs <page.html> <out.mp4> [seconds=8] [fps=30] [w=1280] [h=720] [model=emre.glb]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [page_ = 'turntable.html', out = 'out.mp4', secs = '8', fps_ = '30', w = '1280', h = '720', model = 'emre.glb'] = process.argv.slice(2);
const seconds = +secs, fps = +fps_;
const root = process.cwd();

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('console', m => console.log('[page]', m.text()));
await page.goto(`http://localhost:${port}/${page_}?w=${w}&h=${h}&model=${encodeURIComponent(model)}${process.env.SPREAD ? '&spread=' + process.env.SPREAD : ''}${process.env.QUERY ? '&' + process.env.QUERY : ''}`);
await page.waitForFunction(() => window.__ready || window.__error, null, { timeout: 120000 });
const err = await page.evaluate(() => window.__error);
if (err) { console.error('Load error:', err); process.exit(1); }
console.log('info', JSON.stringify(await page.evaluate(() => window.__info)));

const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'inherit'] });
const total = Math.round(seconds * fps);
for (let i = 0; i < total; i++) {
  const url = await page.evaluate(([t, d]) => { window.renderAt(t, d); return document.querySelector('canvas').toDataURL('image/png'); }, [i / fps, seconds]);
  ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'));
  if (i % 30 === 0) console.log(`frame ${i}/${total}`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close(); server.close();
console.log('done', out);

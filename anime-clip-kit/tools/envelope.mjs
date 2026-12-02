// Loudness envelope (0..1 per video frame) used for the 2-frame anime mouth flap.
// usage: node tools/envelope.mjs <audio> <fps> <out.json> [band]
//   pass "band" when the audio is a full mix (keeps only the voice band); omit for an isolated vocal stem.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';

const [, , src, fpsArg = '24', out, band] = process.argv;
const sr = 8000;
const fps = Number(fpsArg);
const af = band ? ['-af', 'highpass=f=250,lowpass=f=3400'] : [];
const r = spawnSync('ffmpeg', ['-v', 'error', '-i', src, ...af, '-ac', '1', '-ar', String(sr), '-f', 's16le', '-'], {maxBuffer: 1 << 30});
if (r.status !== 0) throw new Error(String(r.stderr));
const buf = r.stdout;
const pcm = new Int16Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + (buf.length & ~1)));
const n = Math.ceil((pcm.length / sr) * fps);
const env = [];
for (let f = 0; f < n; f++) {
  const a = Math.floor((f * sr) / fps);
  const b = Math.min(pcm.length, Math.floor(((f + 1) * sr) / fps));
  let s = 0;
  for (let i = a; i < b; i++) s += pcm[i] * pcm[i];
  env.push(Math.sqrt(s / Math.max(1, b - a)) / 32768);
}
const p95 = [...env].sort((x, y) => x - y)[Math.floor(n * 0.95)] || 1;
fs.writeFileSync(out, JSON.stringify(env.map((v) => +Math.min(1, v / p95).toFixed(3))));
console.log(`wrote ${out}: ${n} frames`);

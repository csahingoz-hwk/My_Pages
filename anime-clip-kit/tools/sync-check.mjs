// Rough lipsync QA: correlates how open the mouth looks (red mouth-interior pixels in a mouth box) with vocal loudness.
// usage: node tools/sync-check.mjs <clip.mp4> <vocals-segment.mp3> [x,y,w,h as fractions of the frame, default 0.44,0.47,0.16,0.19]
// A clear peak (r > 0.3) at a lag within +-3 frames means the mouth follows the voice.
import {spawnSync} from 'node:child_process';

const [, , video, audio, box = '0.44,0.47,0.16,0.19'] = process.argv;
const [x, y, w, h] = box.split(',').map(Number);
const FPS = 30;
const W = 48;
const H = 36;
const run = (args) => {
  const r = spawnSync('ffmpeg', ['-v', 'error', ...args], {maxBuffer: 1 << 30});
  if (r.status !== 0) throw new Error(String(r.stderr));
  return r.stdout;
};
const px = run(['-i', video, '-vf', `fps=${FPS},crop=iw*${w}:ih*${h}:iw*${x}:ih*${y},scale=${W}:${H}`, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-']);
const mouth = [];
for (let f = 0; f + W * H * 3 <= px.length; f += W * H * 3) {
  let open = 0;
  for (let i = 0; i < W * H * 3; i += 3) if (px[f + i] > 1.5 * px[f + i + 1] && px[f + i] > 60) open++;
  mouth.push(open / (W * H));
}
const buf = run(['-i', audio, '-ac', '1', '-ar', '8000', '-f', 's16le', '-']);
const pcm = new Int16Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + (buf.length & ~1)));
const voice = mouth.map((_, f) => {
  const a = Math.floor((f * 8000) / FPS);
  const b = Math.min(pcm.length, Math.floor(((f + 1) * 8000) / FPS));
  let s = 0;
  for (let i = a; i < b; i++) s += pcm[i] * pcm[i];
  return Math.sqrt(s / Math.max(1, b - a));
});
const corr = (a, b) => {
  const n = Math.min(a.length, b.length);
  const ma = a.slice(0, n).reduce((p, c) => p + c, 0) / n;
  const mb = b.slice(0, n).reduce((p, c) => p + c, 0) / n;
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < n; i++) { ab += (a[i] - ma) * (b[i] - mb); aa += (a[i] - ma) ** 2; bb += (b[i] - mb) ** 2; }
  return ab / Math.sqrt(aa * bb || 1);
};
const out = [];
for (let lag = -8; lag <= 8; lag++) out.push([lag, corr(lag >= 0 ? mouth.slice(lag) : mouth, lag >= 0 ? voice : voice.slice(-lag))]);
const best = out.reduce((p, c) => (c[1] > p[1] ? c : p));
console.log(`${video}: frames ${mouth.length}, mouth-open range ${Math.min(...mouth).toFixed(2)}..${Math.max(...mouth).toFixed(2)}`);
console.log(out.map(([l, r]) => `${l}:${r.toFixed(2)}`).join('  '));
const loud = [...voice].sort((a, b) => a - b)[Math.floor(voice.length * 0.6)];
const avg = (sel) => { const v = mouth.filter((_, i) => sel(voice[i])); return v.length ? v.reduce((p, c) => p + c, 0) / v.length : 0; };
console.log(`mouth open while voiced ${avg((v) => v >= loud).toFixed(3)} vs silent ${avg((v) => v < loud * 0.15).toFixed(3)}`);
console.log(`best lag ${best[0]} frames (mouth ${best[0] >= 0 ? 'after' : 'before'} voice), r=${best[1].toFixed(2)}`);

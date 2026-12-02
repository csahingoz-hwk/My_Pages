// Re-renders only some frame ranges and splices them into an existing full render (minutes instead of a full re-render).
// usage: npx tsx tools/patch-render.mts <songId> <existing.mp4> <out.mp4> <clips | a-b [c-d ...]>
//   "clips" re-renders every shot that plays a polished video clip; otherwise give inclusive frame ranges.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {resolveShots} from '../src/engine/Clip';
import {songs} from '../src/songs';

const [, , id, src, out, ...rest] = process.argv;
const entry = songs.find((s) => s.song.id === id);
if (!entry || !src || !out || rest.length === 0) throw new Error('usage: patch-render <songId> <existing.mp4> <out.mp4> <clips | a-b ...>');
const {song} = entry;
const total = Math.ceil(song.duration * song.fps);
let ranges: [number, number][] =
  rest[0] === 'clips'
    ? resolveShots(song, song.fps, total).filter((s) => s.shot.video && song.clips.includes(s.shot.video)).map((s) => [s.from, s.from + s.dur - 1])
    : rest.map((r) => r.split('-').map(Number) as [number, number]);
ranges = ranges.sort((a, b) => a[0] - b[0]);
const sh = (cmd: string, args: string[]) => {
  const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']});
  if (r.status !== 0) throw new Error(`${cmd} failed`);
};
const tmp = `${out}.parts`;
fs.mkdirSync(tmp, {recursive: true});
ranges.forEach(([a, b], i) => {
  console.log(`rendering frames ${a}-${b}`);
  sh('npx', ['remotion', 'render', 'src/index.ts', id, `${tmp}/${i}.mp4`, `--frames=${a}-${b}`, '--crf=16', '--log=error']);
});
const F = `format=yuv420p,setsar=1,fps=${song.fps}`;
const keep: [number, number][] = [];
let at = 0;
for (const [a, b] of ranges) {
  if (a > at) keep.push([at, a]);
  at = b + 1;
}
if (at < total) keep.push([at, total]);
const parts: {t: number; label: string}[] = [];
let fc = keep.length ? `[0:v]split=${keep.length}${keep.map((_, i) => `[s${i}]`).join('')};` : '';
keep.forEach(([a, b], i) => {
  fc += `[s${i}]trim=start_frame=${a}:end_frame=${b},setpts=PTS-STARTPTS,${F}[k${i}];`;
  parts.push({t: a, label: `[k${i}]`});
});
ranges.forEach(([a], i) => {
  fc += `[${i + 1}:v]${F}[n${i}];`;
  parts.push({t: a, label: `[n${i}]`});
});
parts.sort((x, y) => x.t - y.t);
fc += `${parts.map((x) => x.label).join('')}concat=n=${parts.length}:v=1:a=0[v]`;
sh('ffmpeg', ['-v', 'error', '-y', '-i', src, ...ranges.flatMap((_, i) => ['-i', `${tmp}/${i}.mp4`]), '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out]);
fs.rmSync(tmp, {recursive: true});
console.log(`wrote ${out} (${ranges.length} ranges patched, ${total} frames expected)`);

// Renders the vertical shorts listed in a song file (song.shorts) to out/shorts/<songId>-short-<name>.mp4 (1080x1920),
// then fades the audio in and out so the excerpt does not start or stop with a click.
// usage: npx tsx tools/render-shorts.mts <songId> [name ...]     (no name = all of them)
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {songs} from '../src/songs';

const [id, ...only] = process.argv.slice(2);
const entry = songs.find((s) => s.song.id === id);
if (!entry) throw new Error(`unknown song id; known: ${songs.map((s) => s.song.id).join(', ')}`);
const shorts = entry.song.shorts ?? [];
if (!shorts.length) throw new Error(`${id} has no shorts in its song file`);
fs.mkdirSync('out/shorts', {recursive: true});

const run = (cmd: string, args: string[]) => {
  const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']});
  if (r.status !== 0) throw new Error(`${cmd} ${args.slice(0, 4).join(' ')} failed`);
};

for (const s of shorts) {
  if (only.length && !only.includes(s.name)) continue;
  const raw = `out/shorts/${id}-short-${s.name}.raw.mp4`;
  const out = `out/shorts/${id}-short-${s.name}.mp4`;
  const secs = s.to - s.from;
  console.log(`short ${s.name}: ${s.from}s - ${s.to}s (${secs.toFixed(1)}s)`);
  run('npx', ['remotion', 'render', 'src/index.ts', `${id}-short-${s.name}`, raw, '--log=error']);
  // the picture loops back to its first frame, so the sound only needs a short fade at each end
  run('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-c:v', 'copy', '-af', `afade=t=in:d=0.04,afade=t=out:st=${(secs - 0.25).toFixed(2)}:d=0.25`, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);
  fs.unlinkSync(raw);
  console.log('wrote', out);
}

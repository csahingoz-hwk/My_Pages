// Cuts one vocal segment per shot that names a `video`, aligned to the beat-snapped shot start.
// Output: public/<song.dir>/lipsync/<clip>.mp3 plus the clip length (whole seconds) to request from the video model.
// usage: npx tsx tools/lipsync-audio.mts <songId>   (needs public/<song.dir>/vocals.mp3)
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {resolveShots} from '../src/engine/Clip';
import {songs} from '../src/songs';

const entry = songs.find((s) => s.song.id === process.argv[2]);
if (!entry) throw new Error(`unknown song id; known: ${songs.map((s) => s.song.id).join(', ')}`);
const {song} = entry;
const dir = `public/${song.dir}`;
fs.mkdirSync(`${dir}/lipsync`, {recursive: true});
for (const {shot, from, dur} of resolveShots(song, song.fps, Math.ceil(song.duration * song.fps))) {
  if (!shot.video) continue;
  const start = from / song.fps;
  const secs = Math.ceil(dur / song.fps + 0.25);
  const out = `${dir}/lipsync/${shot.video.replace(/\.mp4$/, '.mp3')}`;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(start), '-t', String(secs), '-i', `${dir}/vocals.mp3`, '-af', 'afade=t=in:d=0.03', '-b:a', '192k', out]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  console.log(`${shot.video}\tstart ${start.toFixed(3)}s\trequest ${secs}s\tsinger ${shot.singer}\t${out}`);
}

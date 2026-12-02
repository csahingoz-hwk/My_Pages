// Prints the resolved shot table (frame ranges after beat snapping). Use it to cut audio for lipsync clips.
// usage: npx tsx tools/shots.mts [songId]
import {resolveShots} from '../src/engine/Clip';
import {songs} from '../src/songs';

const id = process.argv[2];
for (const {song} of songs.filter((s) => !id || s.song.id === id)) {
  const total = Math.ceil(song.duration * song.fps);
  for (const {shot, from, dur} of resolveShots(song, song.fps, total)) {
    console.log([song.id, (from / song.fps).toFixed(3), (dur / song.fps).toFixed(3), shot.video ?? '-', shot.bg ?? '-', shot.singer ?? '-'].join('\t'));
  }
}

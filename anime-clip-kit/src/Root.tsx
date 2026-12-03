import React from 'react';
import {Composition} from 'remotion';
import {Clip} from './engine/Clip';
import {Short} from './engine/Short';
import {songs} from './songs';

export const Root: React.FC = () => (
  <>
    {songs.map(({song, env}) => (
      <Composition key={song.id} id={song.id} component={Clip} defaultProps={{song, env}} fps={song.fps} width={1280} height={720} durationInFrames={Math.ceil(song.duration * song.fps)} />
    ))}
    {/* vertical shorts: <songId>-short-<n>, cut from the same shot list (song.shorts) */}
    {songs.flatMap(({song, env}) =>
      (song.shorts ?? []).map((s) => {
        const from = Math.round(s.from * song.fps);
        const id = `${song.id}-short-${s.name}`;
        return <Composition key={id} id={id} component={Short} defaultProps={{song, env, from, total: Math.ceil(song.duration * song.fps), who: s.who, ask: s.ask}} fps={song.fps} width={1080} height={1920} durationInFrames={Math.round(s.to * song.fps) - from} />;
      }),
    )}
  </>
);

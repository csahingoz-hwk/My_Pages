import React from 'react';
import {Composition} from 'remotion';
import {Clip} from './engine/Clip';
import {songs} from './songs';

export const Root: React.FC = () => (
  <>
    {songs.map(({song, env}) => (
      <Composition key={song.id} id={song.id} component={Clip} defaultProps={{song, env}} fps={song.fps} width={1280} height={720} durationInFrames={Math.ceil(song.duration * song.fps)} />
    ))}
  </>
);

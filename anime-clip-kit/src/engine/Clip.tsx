import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {snapToBeat} from './beats';
import {Finish, Lyrics, ShotFx, Titles, useDisplayFont} from './Overlays';
import {Stage} from './Stage';
import type {Song} from './types';

/** Turns the song's shot list into frame ranges, with cuts landing on the beat. */
export const resolveShots = (song: Song, fps: number, total: number) => {
  const starts = song.shots.map((s) => Math.max(0, Math.round((s.snap === false ? s.at : snapToBeat(song.beatAnchors, s.at)) * fps)));
  return song.shots.map((shot, i) => ({shot, from: starts[i], dur: (starts[i + 1] ?? total) - starts[i]}));
};

export const Clip: React.FC<{song: Song; env: number[]; total?: number; bare?: boolean; lyrics?: boolean}> = ({song, env, total, bare, lyrics}) => {
  useDisplayFont();
  const frame = useCurrentFrame();
  const {fps, durationInFrames: own} = useVideoConfig();
  // inside a short the composition is only an excerpt: `total` is the whole song in frames
  const durationInFrames = total ?? own;
  const shots = useMemo(() => resolveShots(song, fps, durationInFrames), [song, fps, durationInFrames]);
  const fade = bare ? 1 : Math.min(interpolate(frame, [0, fps], [0, 1], {extrapolateRight: 'clamp'}), interpolate(frame, [durationInFrames - fps * 2, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp'}));
  return (
    <AbsoluteFill style={{backgroundColor: '#020408'}}>
      <Audio src={staticFile(`${song.dir}/song.mp3`)} />
      <AbsoluteFill style={{opacity: fade}}>
        {shots.map(({shot, from, dur}) => (
          <Sequence key={from} from={from} durationInFrames={dur}>
            <Stage shot={shot} song={song} env={env} from={from} dur={dur} />
            <ShotFx shot={shot} song={song} from={from} />
          </Sequence>
        ))}
        <Finish />
        {lyrics === false ? null : <Lyrics song={song} />}
        <Titles song={song} total={total} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

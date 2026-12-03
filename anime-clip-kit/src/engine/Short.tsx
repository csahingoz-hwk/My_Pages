import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Clip} from './Clip';
import type {Song} from './types';

const FONT = 'Anton, "DejaVu Sans", sans-serif';
const SHADOW = '0 4px 18px rgba(0,0,0,.85), 0 0 3px #05070b';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * A vertical (1080x1920) excerpt of a clip for YouTube Shorts. Plays the song's own shots from frame `from`,
 * adds the city header, a "full clip on the channel" tag for the last seconds, and fades to black at the end.
 * Keep text out of the bottom quarter and the right edge: the Shorts player draws its own buttons there.
 */
export const Short: React.FC<{song: Song; env: number[]; from: number; total: number}> = ({song, env, from, total}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width} = useVideoConfig();
  const u = width / 1080;
  const headIn = interpolate(frame, [4, 14], [0, 1], clamp);
  const cta = interpolate(frame, [durationInFrames - fps * 5, durationInFrames - fps * 4.6], [0, 1], clamp);
  const out = interpolate(frame, [durationInFrames - fps * 0.5, durationInFrames - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#020408'}}>
      <Sequence from={-from} durationInFrames={total}>
        <Clip song={song} env={env} total={total} bare />
      </Sequence>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,4,8,.7) 0%, rgba(2,4,8,0) 22%)'}} />
      <div lang="tr" style={{position: 'absolute', left: 56 * u, top: 150 * u, opacity: headIn, transform: `translateX(${(1 - headIn) * -24}px)`, fontFamily: FONT, textTransform: 'uppercase'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22 * u}}>
          {song.plate ? (
            <div style={{border: `${5 * u}px solid #E4B750`, color: '#E4B750', fontSize: 54 * u, lineHeight: 1, padding: `${8 * u}px ${16 * u}px`, letterSpacing: 2, background: 'rgba(3,7,19,.6)'}}>TR {song.plate}</div>
          ) : null}
          <div style={{fontSize: 74 * u, lineHeight: 1, color: '#F4F2EA', letterSpacing: 2, textShadow: SHADOW}}>{song.subtitle ?? song.title}</div>
        </div>
        {song.subtitle ? <div style={{fontSize: 42 * u, marginTop: 14 * u, color: '#EFD496', letterSpacing: 2, textShadow: SHADOW}}>‘{song.title}’</div> : null}
        <div style={{marginTop: 26 * u, opacity: cta, transform: `translateY(${(1 - cta) * 12}px)`, display: 'inline-block', background: '#EE0F1F', color: '#F4F2EA', fontSize: 40 * u, lineHeight: 1, padding: `${12 * u}px ${18 * u}px`, letterSpacing: 2}}>▶ Klibin tamamı kanalda</div>
      </div>
      <AbsoluteFill style={{backgroundColor: '#020408', opacity: out}} />
    </AbsoluteFill>
  );
};

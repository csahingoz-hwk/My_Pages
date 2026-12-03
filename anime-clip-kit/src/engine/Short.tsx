import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {characters} from '../characters';
import {Clip} from './Clip';
import type {Song} from './types';

const FONT = 'Anton, "DejaVu Sans", sans-serif';
const MONO = '"KOD Mono", "DejaVu Sans Mono", monospace';
const SHADOW = '0 4px 18px rgba(0,0,0,.85), 0 0 3px #05070b';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * A vertical (1080x1920) excerpt of a clip for YouTube Shorts, playing the song's own shots from frame `from`.
 * - Opens on the city's licence-plate number, full screen, and returns to it on the last frames, so the loop
 *   restarts on the same picture.
 * - Header: plate, city, song title and (optionally) the featured character's stage name.
 * - Last seconds: "full clip on the channel" tag and, with `ask`, the "which city next?" question.
 * Keep text out of the bottom quarter and the right edge: the Shorts player draws its own buttons there.
 */
export const Short: React.FC<{song: Song; env: number[]; from: number; total: number; who?: string; ask?: boolean}> = ({song, env, from, total, who, ask}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames: D, width} = useVideoConfig();
  const u = width / 1080;
  const accent = song.accent ?? '#E4B750';
  const c = who ? characters[who] : undefined;
  const hold = Math.round(fps * 0.7);
  const outro = interpolate(frame, [D - 10, D - 5], [0, 1], clamp);
  const big = Math.max(interpolate(frame, [hold, hold + 8], [1, 0], clamp), outro);
  const head = interpolate(frame, [hold + 4, hold + 12], [0, 1], clamp) * (1 - outro);
  const cta = interpolate(frame, [D - fps * 4.5, D - fps * 4.1], [0, 1], clamp) * (1 - outro);
  const chip: React.CSSProperties = {display: 'inline-block', fontSize: 40 * u, lineHeight: 1, padding: `${12 * u}px ${18 * u}px`, letterSpacing: 2};
  return (
    <AbsoluteFill style={{backgroundColor: '#020408'}}>
      <Sequence from={-from} durationInFrames={total}>
        {/* captions wait until the plate has left, and stop before it returns */}
        <Clip song={song} env={env} total={total} bare lyrics={big < 0.05} />
      </Sequence>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,4,8,.7) 0%, rgba(2,4,8,0) 24%)'}} />

      <div lang="tr" style={{position: 'absolute', left: 56 * u, top: 150 * u, opacity: head, transform: `translateX(${(1 - head) * -24}px)`, fontFamily: FONT, textTransform: 'uppercase'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22 * u}}>
          {song.plate ? (
            <div style={{border: `${5 * u}px solid ${accent}`, color: accent, fontFamily: MONO, fontWeight: 800, fontFeatureSettings: "'zero' 1", fontSize: 50 * u, lineHeight: 1, padding: `${8 * u}px ${14 * u}px`, background: 'rgba(3,7,19,.6)'}}>TR {song.plate}</div>
          ) : null}
          <div style={{fontSize: 74 * u, lineHeight: 1, color: '#F4F2EA', letterSpacing: 2, textShadow: SHADOW}}>{song.subtitle ?? song.title}</div>
        </div>
        {song.subtitle ? <div style={{fontSize: 42 * u, marginTop: 14 * u, color: accent, letterSpacing: 2, textShadow: SHADOW}}>‘{song.title}’</div> : null}
        {c ? (
          <div style={{marginTop: 20 * u, display: 'flex', alignItems: 'center', gap: 14 * u}}>
            <div style={{width: 12 * u, height: 50 * u, background: c.color}} />
            <div style={{fontSize: 56 * u, lineHeight: 1, color: c.color, letterSpacing: 3, textShadow: SHADOW}}>{c.name}</div>
          </div>
        ) : null}
        <div style={{marginTop: 26 * u, opacity: cta, transform: `translateY(${(1 - cta) * 12}px)`, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 * u}}>
          <div style={{...chip, background: '#EE0F1F', color: '#F4F2EA'}}>▶ Klibin tamamı kanalda</div>
          {ask ? <div style={{...chip, background: '#F4F2EA', color: '#030713'}}>Sıradaki şehir hangisi olsun?</div> : null}
        </div>
      </div>

      <AbsoluteFill style={{backgroundColor: 'rgba(3,7,19,.8)', opacity: big}} />
      <AbsoluteFill lang="tr" style={{alignItems: 'center', justifyContent: 'center', opacity: big, transform: `scale(${0.6 + 0.4 * big})`}}>
        <div style={{border: `${16 * u}px solid ${accent}`, borderRadius: 22 * u, padding: `${18 * u}px ${48 * u}px ${30 * u}px`, background: 'rgba(3,7,19,.85)', color: accent, fontFamily: MONO, fontWeight: 800, fontFeatureSettings: "'zero' 1"}}>
          <div style={{fontSize: 76 * u, lineHeight: 1, letterSpacing: 10 * u}}>TR</div>
          <div style={{fontSize: 430 * u, lineHeight: 0.95}}>{song.plate ?? '00'}</div>
        </div>
        <div style={{fontFamily: FONT, textTransform: 'uppercase', fontSize: 130 * u, lineHeight: 1, marginTop: 40 * u, color: '#F4F2EA', letterSpacing: 6 * u, textShadow: SHADOW}}>{song.subtitle ?? song.title}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {characters} from '../characters';
import {beatPulse} from './beats';
import type {Shot, Song} from './types';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FONT = 'Anton, "DejaVu Sans", sans-serif';
const OUTLINE = '3px 3px 0 #05070b, -3px 3px 0 #05070b, 3px -3px 0 #05070b, -3px -3px 0 #05070b, 0 4px 14px rgba(0,0,0,.8)';

const RANGES: Record<string, string> = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+2215',
  'latin-ext': 'U+0100-0130,U+0132-0151,U+0154-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
let fontReady: Promise<unknown> | null = null;
/** Loads the bundled display font (covers Turkish and other Latin-extended alphabets) before any frame renders. */
export const useDisplayFont = () => {
  const [handle] = useState(() => delayRender('display font'));
  useEffect(() => {
    fontReady ??= Promise.all([
      ...Object.entries(RANGES).map(([k, unicodeRange]) =>
        new FontFace('Anton', `url(${staticFile(`fonts/anton-${k}.woff2`)})`, {unicodeRange}).load().then((f) => document.fonts.add(f)),
      ),
      // plate numbers (the brand's slashed zero)
      new FontFace('KOD Mono', `url(${staticFile('fonts/kod-mono-800.ttf')})`, {weight: '800'}).load().then((f) => document.fonts.add(f)),
    ]);
    fontReady.then(() => continueRender(handle));
  }, [handle]);
};

/** Karaoke caption: the line fills with the singer's colour as it is sung. */
export const Lyrics: React.FC<{song: Song}> = ({song}) => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const line = song.lines.find((l) => t >= l.t[0] - 0.12 && t <= l.t[1] + 0.3);
  if (!line) return null;
  const p = interpolate(t, line.t, [0, 1], clamp);
  const inP = interpolate(t, [line.t[0] - 0.12, line.t[0] + 0.06], [0, 1], clamp);
  if (height > width) return <LyricsTall line={line} p={p} inP={inP} width={width} height={height} />;
  const base: React.CSSProperties = {fontFamily: FONT, fontSize: 40, letterSpacing: 1.5, textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: OUTLINE};
  return (
    <AbsoluteFill lang="tr" style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 62}}>
      <div style={{position: 'relative', opacity: inP, transform: `translateY(${(1 - inP) * 14}px) skewX(-6deg)`}}>
        <div style={{...base, color: '#f4f6fa'}}>{line.text}</div>
        <div style={{...base, color: characters[line.who]?.color ?? '#fff', position: 'absolute', left: 0, top: 0, width: `${p * 100}%`, overflow: 'hidden'}}>{line.text}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Splits a lyric into balanced rows of about `max` characters, breaking at spaces. */
const rows = (text: string, max: number) => {
  const n = Math.min(4, Math.max(1, Math.ceil(text.length / max)));
  const words = text.split(' ');
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    const target = text.length / n;
    if (cur && out.length < n - 1 && cur.length + w.length / 2 > target) {
      out.push(cur);
      cur = w;
    } else cur = cur ? `${cur} ${w}` : w;
  }
  out.push(cur);
  return out;
};

/** Vertical (9:16) caption: the same karaoke fill, stacked in short rows above the area the Shorts player covers. */
const LyricsTall: React.FC<{line: Song['lines'][number]; p: number; inP: number; width: number; height: number}> = ({line, p, inP, width, height}) => {
  const list = rows(line.text, 16);
  const longest = Math.max(...list.map((r) => r.length));
  const box = width * 0.76;
  const fontSize = Math.min(width * 0.1, box / (longest * 0.47));
  const base: React.CSSProperties = {fontFamily: FONT, fontSize, lineHeight: 1.18, letterSpacing: 1.5, textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: OUTLINE};
  const total = list.reduce((a, r) => a + r.length, 0);
  let before = 0;
  return (
    <AbsoluteFill lang="tr" style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: height * 0.25}}>
      <div style={{opacity: inP, transform: `translateY(${(1 - inP) * 20}px) skewX(-6deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {list.map((r, i) => {
          const fill = interpolate(p * total, [before, before + r.length], [0, 1], clamp);
          before += r.length;
          return (
            <div key={i} style={{position: 'relative'}}>
              <div style={{...base, color: '#f4f6fa'}}>{r}</div>
              <div style={{...base, color: characters[line.who]?.color ?? '#fff', position: 'absolute', left: 0, top: 0, width: `${fill * 100}%`, overflow: 'hidden'}}>{r}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Opening title and end card. */
export const Titles: React.FC<{song: Song; total?: number}> = ({song, total}) => {
  const {fps, durationInFrames, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const end = (total ?? durationInFrames) / fps;
  const k = height > width ? 0.62 : 1;
  const [a, b] = t >= song.endAt ? [song.endAt, end] : song.titleAt;
  if (t < a || t > b) return null;
  const o = Math.min(interpolate(t, [a, a + 0.5], [0, 1], clamp), interpolate(t, [b - 0.6, b], [1, 0], clamp));
  const grow = 1 + (t - a) * 0.012;
  return (
    <AbsoluteFill lang="tr" style={{justifyContent: 'center', alignItems: 'center', opacity: o}}>
      <div style={{textAlign: 'center', transform: `scale(${grow})`, fontFamily: FONT, textTransform: 'uppercase', color: '#f4f6fa', textShadow: OUTLINE}}>
        <div style={{fontSize: 104 * k, letterSpacing: 6 * k, lineHeight: 1.05, padding: '0 40px'}}>{song.title}</div>
        {song.subtitle ? <div style={{fontSize: 40, letterSpacing: 26 * k, marginTop: 14, color: '#ffb84a'}}>{song.subtitle}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

/** Per-shot effects: colour grade, cut flash, lightning, speed lines, name tag. Runs inside the shot's Sequence. */
export const ShotFx: React.FC<{shot: Shot; song: Song; from: number}> = ({shot, song, from}) => {
  const local = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {pulse, bar} = beatPulse(song.beatAnchors, (local + from) / fps);
  const fx = shot.fx ?? [];
  const grade = {cold: ['#0b3a55', 0.3], warm: ['#ff8a2a', 0.2], mono: ['#3a4756', 0.5], dawn: ['#ff9a6b', 0.28], none: ['#000', 0]}[shot.grade ?? 'none'] as [string, number];
  const flash = fx.includes('flash') ? interpolate(local, [0, 5], [0.85, 0], clamp) : 0;
  const bolt = fx.includes('lightning') ? Math.max(interpolate(local, [0, 3], [0.7, 0], clamp), interpolate(local, [5, 6, 10], [0, 0.5, 0], clamp)) : 0;
  const lines = fx.includes('speedlines') ? (bar ? pulse : pulse * 0.4) * 0.5 : 0;
  const who = shot.tag ? characters[shot.tag] : undefined;
  const tagIn = interpolate(local, [4, 12, fps * 3, fps * 3 + 8], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      {shot.grade === 'mono' ? <AbsoluteFill style={{backdropFilter: 'saturate(0.25) contrast(1.1)'}} /> : null}
      <AbsoluteFill style={{backgroundColor: grade[0], opacity: grade[1], mixBlendMode: 'soft-light'}} />
      {lines > 0.01 ? (
        <AbsoluteFill
          style={{
            opacity: lines,
            background: `repeating-conic-gradient(from ${random(`sl${Math.floor(local / 2)}`) * 360}deg, rgba(255,255,255,.9) 0deg 0.6deg, transparent 0.6deg 5deg)`,
            maskImage: 'radial-gradient(ellipse at center, transparent 42%, black 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 42%, black 78%)',
          }}
        />
      ) : null}
      <AbsoluteFill style={{backgroundColor: '#dff3ff', opacity: Math.max(flash, bolt)}} />
      {who ? (
        <div lang="tr" style={{position: 'absolute', left: 64, bottom: 150, opacity: tagIn, transform: `translateX(${(1 - tagIn) * -30}px) skewX(-6deg)`, borderLeft: `8px solid ${who.color}`, paddingLeft: 14}}>
          <div style={{fontFamily: FONT, fontSize: 46, color: '#f4f6fa', textTransform: 'uppercase', letterSpacing: 2, textShadow: OUTLINE}}>{who.name}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Always-on finish: vignette and cinema bars. */
export const Finish: React.FC = () => {
  const {width, height} = useVideoConfig();
  const bars = width > height;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(2,4,8,.72) 100%)'}} />
      {bars ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 26, background: '#020408'}} /> : null}
      {bars ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 26, background: '#020408'}} /> : null}
    </AbsoluteFill>
  );
};

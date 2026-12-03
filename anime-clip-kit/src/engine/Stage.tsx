import {useLoader, useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useMemo} from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {characters} from '../characters';
import {beatPulse} from './beats';
import {Figure3D} from './Figure3D';
import type {CameraMove, Cast, Shot, Song} from './types';

const FOV = 35;
const CAM_Z = 10;
const BG_Z = -8;
/** Visible frame height (world units) at depth z for a camera at camZ. */
const visH = (z: number, camZ = CAM_Z) => 2 * (camZ - z) * Math.tan((FOV * Math.PI) / 360);

const useTex = (src: string) => {
  const tex = useLoader(THREE.TextureLoader, src);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const canvasTex = (draw: (g: CanvasRenderingContext2D, s: number) => void) => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  draw(c.getContext('2d') as CanvasRenderingContext2D, 256);
  return new THREE.CanvasTexture(c);
};

/**
 * Moves the camera through the shot. Runs in the render phase so the frame is never one step behind.
 * Shots with a cast orbit around it for parallax; plate-only shots (`flat`) get a classic slide-and-zoom across the painting.
 */
type Sweep = {x: number; pan: number; dir: number};
const Rig: React.FC<{move: CameraMove; p: number; punch: number; t: number; flat: boolean; y0: number; sweep?: Sweep | null}> = ({move, p, punch, t, flat, y0, sweep}) => {
  const camera = useThree((s) => s.camera);
  const side = move === 'panR' ? 1 : -1;
  let x = 0;
  let y = 0;
  let z = CAM_Z - (flat ? 0.6 : 0.2) * p;
  let lx = 0;
  let ly = 0;
  if (flat) {
    if (move === 'push') z = CAM_Z - 2 * p;
    if (move === 'pull') z = CAM_Z - 2 * (1 - p);
    if (move === 'panL' || move === 'panR') {
      x = side * (p * 2 - 1) * 1.2;
      z = CAM_Z - 0.4 - 0.5 * p;
    }
    if (move === 'crane') {
      y = -0.6 + 1.2 * p;
      z = CAM_Z - 0.4 - 0.6 * p;
    }
    if (move === 'orbit') {
      x = (p * 2 - 1) * 0.9;
      y = (1 - p * 2) * 0.35;
      z = CAM_Z - 0.3 - 0.9 * p;
    }
  } else {
    if (move === 'push') z = CAM_Z - 1.1 * p;
    if (move === 'pull') z = CAM_Z - 1.1 * (1 - p);
    if (move === 'panL' || move === 'panR') {
      x = side * (p * 2 - 1) * 0.95;
      lx = x * 0.45;
      z = CAM_Z - 0.5;
    }
    if (move === 'crane') {
      y = -0.1 + 0.8 * p;
      ly = y * 0.45;
      z = CAM_Z - 0.4 - 0.5 * p;
    }
    if (move === 'orbit') {
      x = (p * 2 - 1) * 1.5;
      z = CAM_Z - 0.6;
    }
  }
  if (flat && sweep) {
    // vertical video: travel sideways across the painting, easing in and out
    const e = p * p * (3 - 2 * p);
    x = Math.max(-7.6, Math.min(7.6, sweep.x + sweep.dir * (e * 2 - 1) * sweep.pan));
  }
  // hand-held drift + a small punch-in on the beat
  x += Math.sin(t * 1.3) * 0.03;
  y += Math.sin(t * 1.9 + 1) * 0.025 + (flat ? y0 : 0);
  camera.position.set(x, y, z - punch * 0.22);
  camera.lookAt(flat ? x : lx, flat ? y : ly, 0);
  return null;
};

const Plate: React.FC<{src: string; cover: number}> = ({src, cover}) => {
  const tex = useTex(src);
  const img = tex.image as HTMLImageElement;
  const h = visH(BG_Z) * cover;
  return (
    <mesh position={[0, 0, BG_Z]} renderOrder={0}>
      <planeGeometry args={[(h * img.width) / img.height, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} depthWrite={false} />
    </mesh>
  );
};

/** Drifting ground haze: sells the depth between the plate and the cast. */
const Fog: React.FC<{z: number; y: number; opacity: number; t: number; speed: number}> = ({z, y, opacity, t, speed}) => {
  const tex = useMemo(
    () =>
      canvasTex((g, s) => {
        const gr = g.createLinearGradient(0, 0, 0, s);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(0.55, 'rgba(255,255,255,0.55)');
        gr.addColorStop(1, 'rgba(255,255,255,1)');
        g.fillStyle = gr;
        g.fillRect(0, 0, s, s);
      }),
    [],
  );
  const h = visH(z) * 0.55;
  return (
    <mesh position={[Math.sin(t * speed) * 0.8, y, z]} renderOrder={z > 0 ? 40 : 5}>
      <planeGeometry args={[visH(z) * 3.2, h]} />
      <meshBasicMaterial map={tex} color="#7fb6c9" transparent opacity={opacity} toneMapped={false} depthWrite={false} />
    </mesh>
  );
};

const SNOW = 420;
const Snow: React.FC<{t: number}> = ({t}) => {
  const px = useThree((s) => (s.size.height * s.viewport.dpr) / 720);
  const {geo, uniforms} = useMemo(() => {
    const pos = new Float32Array(SNOW * 3);
    const seed = new Float32Array(SNOW);
    for (let i = 0; i < SNOW; i++) {
      pos[i * 3] = (random(`sx${i}`) - 0.5) * 20;
      pos[i * 3 + 1] = (random(`sy${i}`) - 0.5) * 12;
      pos[i * 3 + 2] = random(`sz${i}`) * 10 - 6;
      seed[i] = random(`ss${i}`);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return {geo: g, uniforms: {uTime: {value: 0}, uPx: {value: 1}}};
  }, []);
  uniforms.uTime.value = t;
  uniforms.uPx.value = px;
  return (
    <points geometry={geo} renderOrder={50} frustumCulled={false}>
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`uniform float uTime; uniform float uPx; attribute float aSeed; varying float vA;
          void main(){ vec3 p = position;
            p.y = mod(p.y - uTime*(0.55+aSeed*0.9) + 6.0, 12.0) - 6.0;
            p.x += sin(uTime*0.7 + aSeed*40.0)*0.3 - uTime*0.12*aSeed;
            p.x = mod(p.x + 10.0, 20.0) - 10.0;
            vec4 mv = modelViewMatrix*vec4(p,1.0);
            gl_PointSize = (2.0+aSeed*3.5) * uPx * (10.0 / -mv.z);
            vA = 0.35 + aSeed*0.5;
            gl_Position = projectionMatrix*mv; }`}
        fragmentShader={`varying float vA;
          void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard;
            gl_FragColor = vec4(0.92,0.96,1.0,(0.5-d)*2.0*vA); }`}
      />
    </points>
  );
};

type FigureProps = {c: Cast; index: number; active: boolean; dim: boolean; open: boolean; pulse: number; beat: number; local: number; fps: number};

const Figure: React.FC<FigureProps> = ({c, index, active, dim, open, pulse, beat, local, fps}) => {
  const closed = useTex(staticFile(`characters/${c.id}/cut_closed.png`));
  const opened = useTex(staticFile(`characters/${c.id}/cut_open.png`));
  const glow = useMemo(
    () =>
      canvasTex((g, s) => {
        const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
        gr.addColorStop(0, 'rgba(255,255,255,1)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, s, s);
      }),
    [],
  );
  const meta = characters[c.id];
  const img = closed.image as HTMLImageElement;
  const h = 5.2 * (c.scale ?? 1) * (meta?.height ?? 1);
  const w = (h * img.width) / img.height;
  const z = c.z ?? (active ? 0.8 : index * 0.15);
  const inP = c.enter ? interpolate(local, [0, fps * 0.45], [0, 1], {extrapolateRight: 'clamp', easing: (v) => 1 - (1 - v) ** 3}) : 1;
  const ex = c.enter === 'left' ? -(1 - inP) * 4 : c.enter === 'right' ? (1 - inP) * 4 : 0;
  const ey = c.enter === 'rise' ? -(1 - inP) * 2.5 : 0;
  const bob = (active ? 0.1 : 0.05) * pulse;
  const sway = Math.sin((beat * Math.PI) / 2 + index * 1.7) * 0.012;
  const breath = 1 + Math.sin((local / fps) * 1.6 + index * 2) * 0.004;
  // feet sit below the frame; big close figures slide down so the head keeps its headroom
  const y = Math.min(-visH(0) / 2 - 0.55 + h / 2, visH(z) * 0.33 - h / 2) + bob + ey;
  const color = c.shadow ? '#04070c' : dim ? '#77849c' : '#ffffff';
  const mat = (map: THREE.Texture) => (
    <meshBasicMaterial map={map} color={color} transparent opacity={inP} toneMapped={false} depthWrite={false} side={THREE.DoubleSide} />
  );
  return (
    <group position={[(c.x ?? 0) + ex, y, z]} rotation={[0, 0, sway]} scale={[(c.flip ? -1 : 1) * breath, breath, 1]}>
      {active && !c.shadow ? (
        <mesh position={[0, 0.3, -0.05]} renderOrder={9}>
          <planeGeometry args={[w * 2, h * 1.35]} />
          <meshBasicMaterial map={glow} color={meta?.color ?? '#ffffff'} transparent opacity={0.22 + 0.3 * pulse} blending={THREE.AdditiveBlending} toneMapped={false} depthWrite={false} />
        </mesh>
      ) : null}
      <mesh visible={!open} renderOrder={10 + index + (active ? 5 : 0)}>
        <planeGeometry args={[w, h]} />
        {mat(closed)}
      </mesh>
      <mesh visible={open} renderOrder={10 + index + (active ? 5 : 0)}>
        <planeGeometry args={[w, h]} />
        {mat(opened)}
      </mesh>
    </group>
  );
};

/** One shot: either the 2.5D three.js stage or a polished video clip, both under the same snow and haze. */
export const Stage: React.FC<{shot: Shot; song: Song; env: number[]; from: number; dur: number}> = ({shot, song, env, from, dur}) => {
  const local = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const g = local + from;
  const t = g / fps;
  const {beat, pulse, bar} = beatPulse(song.beatAnchors, t);
  const energy = shot.energy ?? 0.5;
  const punch = (bar ? pulse : pulse * 0.35) * energy;
  const p = local / Math.max(1, dur - 1);
  const useVideo = shot.video && song.clips.includes(shot.video);
  // a painting with nobody on stage: slide and zoom across it instead of orbiting
  const flat = !useVideo && !shot.cast?.length;
  const portrait = height > width;
  const wide = shot.cam === 'panL' || shot.cam === 'panR' || shot.cam === 'orbit';
  const pf = shot.portrait ?? (shot.bg ? song.portraits?.[shot.bg] : undefined);
  const sweep: Sweep | null =
    portrait && flat
      ? {x: pf?.x ?? 0, pan: pf?.pan ?? (wide ? Math.min(4.5, (0.85 * dur) / fps) : 1), dir: pf?.dir ?? (shot.cam === 'panL' ? -1 : 1)}
      : null;
  // vertical video is about a third as wide: pull the cast together so nobody stands outside the frame
  const cast = (shot.cast ?? []).map((c) => (portrait ? {...c, x: (c.x ?? 0) * 0.36, scale: (c.scale ?? 1) * 0.7} : c));

  // limited-animation lipsync: mouth flaps "on threes" while the singer's line is running and the voice is loud enough
  const v = env[g] ?? 0;
  const inLine = song.lines.some((l) => l.who === shot.singer && t >= l.t[0] - 0.08 && t <= (l.ad ?? l.t[1]) + 0.15);
  const open = inLine && (v > 0.55 || (v > 0.2 && Math.floor(g / 3) % 2 === 0));

  return (
    <AbsoluteFill style={{backgroundColor: '#05070b'}}>
      {useVideo ? (
        // slow push-in plus a small bob and sway on the beat, so a static AI close-up still grooves with the track
        <AbsoluteFill style={{transform: `translateY(${-pulse * energy * 6}px) rotate(${Math.sin((beat * Math.PI) / 2) * 0.35}deg) scale(${1.06 + 0.05 * p + punch * 0.012})`}}>
          <OffthreadVideo muted src={staticFile(`${song.dir}/clips/${shot.video}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </AbsoluteFill>
      ) : null}
      <ThreeCanvas flat width={width} height={height} camera={{fov: FOV, position: [0, 0, CAM_Z], near: 0.1, far: 100}} style={{position: 'absolute', inset: 0}}>
        <Rig move={useVideo ? 'static' : (shot.cam ?? 'static')} p={p} punch={useVideo ? 0 : punch} t={t} flat={flat} y0={shot.y ?? 0} sweep={sweep} />
        {!useVideo && shot.bg ? <Plate src={staticFile(`${song.dir}/bg/${shot.bg}.jpg`)} cover={flat ? 1.11 : 1.3} /> : null}
        {!useVideo && shot.cast?.some((c) => c.model) ? (
          <>
            <hemisphereLight args={['#9fb8d6', '#2a2633', 1.6]} />
            <directionalLight position={[3, 5, 6]} intensity={2.2} color="#ffd9a8" />
            <directionalLight position={[-4, 3, -3]} intensity={1.6} color="#6fd6ff" />
          </>
        ) : null}
        {!useVideo ? <Fog z={-3} y={-visH(-3) * 0.3} opacity={0.2} t={t} speed={0.11} /> : null}
        {!useVideo
          ? cast.map((c, i) =>
              c.model ? (
                <Figure3D key={c.id} c={c} index={i} active={c.id === shot.singer} dim={Boolean(shot.singer) && c.id !== shot.singer} local={local} fps={fps} floorY={-visH(0) / 2 + 0.35} />
              ) : (
              <Figure key={c.id} c={c} index={i} active={c.id === shot.singer} dim={Boolean(shot.singer) && c.id !== shot.singer} open={c.id === shot.singer && open} pulse={pulse} beat={beat} local={local} fps={fps} />
              ),
            )
          : null}
        {!useVideo ? <Fog z={2} y={-visH(2) * 0.42} opacity={0.16} t={t + 9} speed={0.17} /> : null}
        <Snow t={t} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

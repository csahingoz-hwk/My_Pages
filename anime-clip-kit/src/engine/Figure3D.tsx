import {useLoader} from '@react-three/fiber';
import React, {useMemo} from 'react';
import {interpolate, staticFile} from 'remotion';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/examples/jsm/utils/SkeletonUtils.js';
import type {Cast} from './types';

/**
 * A rigged 3D cast member (public/characters/<id>/3d/<id>-<model>.glb), cel-shaded with an
 * inverted-hull outline so it sits in the hand-drawn plates. Animation is driven by the frame number,
 * so every render of the same frame is identical.
 */

/** Opens the upper legs outwards (degrees) for rigs whose hip joints came out too close together. */
const LEG_SPREAD: Record<string, number> = {fedora: 7};

/** Full-body height in world units at scale 1 (the 2D cutouts are cropped at the knee; 3D shows the feet). */
export const BODY_H = 3.5;

const ramp = (() => {
  const t = new THREE.DataTexture(new Uint8Array([70, 70, 70, 255, 150, 150, 150, 255, 245, 245, 245, 255]), 3, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

/** Black outline: the skinned mesh again, back faces only, pushed out along its normals after skinning. */
const outlineMaterial = (width: number) => {
  const m = new THREE.MeshBasicMaterial({color: '#05070c', side: THREE.BackSide});
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>\n transformed += normalize(objectNormal) * ${width.toFixed(5)};`);
  };
  return m;
};

type Props = {c: Cast; index: number; active: boolean; dim: boolean; local: number; fps: number; floorY: number};

export const Figure3D: React.FC<Props> = ({c, index, active, dim, local, fps, floorY}) => {
  const kind = c.model ?? 'idle';
  const gltf = useLoader(GLTFLoader, staticFile(`characters/${c.id}/3d/${c.id}-${kind}.glb`));

  const rig = useMemo(() => {
    const root = cloneSkinned(gltf.scene) as THREE.Object3D;
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const height = box.max.y - box.min.y;
    const outlines: THREE.Object3D[] = [];
    root.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isMesh) return;
      const old = m.material as THREE.MeshStandardMaterial;
      m.material = new THREE.MeshToonMaterial({map: old.map ?? null, color: '#ffffff', gradientMap: ramp});
      m.frustumCulled = false;
      if (m.isSkinnedMesh) {
        const o2 = new THREE.SkinnedMesh(m.geometry, outlineMaterial(height * 0.0055));
        o2.bind(m.skeleton, m.bindMatrix);
        o2.frustumCulled = false;
        outlines.push(o2);
        m.parent?.add(o2);
      }
    });
    const mixer = new THREE.AnimationMixer(root);
    const clip = gltf.animations[0];
    if (clip) mixer.clipAction(clip).play();
    const legs: THREE.Bone[] = [];
    root.traverse((o) => {
      if ((o as THREE.Bone).isBone && /^(Left|Right)UpLeg$/.test(o.name)) legs.push(o as THREE.Bone);
    });
    return {root, mixer, height, minY: box.min.y, legs};
  }, [gltf]);

  const t = local / fps;
  rig.mixer.setTime(t + index * 0.37);

  const s = (BODY_H * (c.scale ?? 1)) / rig.height;
  const inP = c.enter ? interpolate(local, [0, fps * 0.45], [0, 1], {extrapolateRight: 'clamp', easing: (v) => 1 - (1 - v) ** 3}) : 1;
  const ex = c.enter === 'left' ? -(1 - inP) * 4 : c.enter === 'right' ? (1 - inP) * 4 : 0;
  const x = (c.x ?? 0) + ex + (c.walk ?? 0) * t;
  const z = c.z ?? (active ? 0.6 : index * 0.15);
  const yaw = THREE.MathUtils.degToRad(c.turn ?? 0);

  // legs: rotate in world space around the character's forward axis
  const spread = THREE.MathUtils.degToRad(LEG_SPREAD[c.id] ?? 0);
  if (spread && rig.legs.length) {
    rig.root.updateMatrixWorld(true);
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(rig.root.getWorldQuaternion(new THREE.Quaternion()));
    for (const b of rig.legs) {
      const pq = b.parent!.getWorldQuaternion(new THREE.Quaternion());
      const add = new THREE.Quaternion().setFromAxisAngle(fwd, b.name.startsWith('Left') ? spread : -spread);
      b.quaternion.premultiply(pq.clone().invert().multiply(add).multiply(pq));
    }
  }

  // colour: silhouettes go black, dimmed members go cold
  const tint = c.shadow ? '#04070c' : dim ? '#7d8aa3' : '#ffffff';
  rig.root.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshToonMaterial;
    if (m && (m as THREE.Material).type === 'MeshToonMaterial') m.color.set(tint);
  });

  return (
    <group position={[x, floorY - rig.minY * s, z]} rotation={[0, yaw, 0]} scale={[s, s, s]}>
      <primitive object={rig.root} />
    </group>
  );
};

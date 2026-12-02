import type {Song} from '../engine/types';
import yediTepeEnv from './yedi-tepe.env.json';
import {song as yediTepe} from './yedi-tepe';
import ankaraEnv from './ayaz-ve-neon-ankara.env.json';
import {song as ankara} from './ayaz-ve-neon-ankara';

/** Register every clip here: the song definition plus its mouth-flap envelope (tools/envelope.mjs). */
export const songs: {song: Song; env: number[]}[] = [
  {song: yediTepe, env: yediTepeEnv},
  {song: ankara, env: ankaraEnv},
];

import type {Song} from '../engine/types';
import yediTepeEnv from './yedi-tepe.env.json';
import {song as yediTepe} from './yedi-tepe';
import ankaraEnv from './ayaz-ve-neon-ankara.env.json';
import {song as ankara} from './ayaz-ve-neon-ankara';
import izmirEnv from './kordonda-barut-izmir.env.json';
import {song as izmir} from './kordonda-barut-izmir';
import adanaEnv from './sifir-bir-atesi-adana.env.json';
import {song as adana} from './sifir-bir-atesi-adana';

/** Register every clip here: the song definition plus its mouth-flap envelope (tools/envelope.mjs). */
export const songs: {song: Song; env: number[]}[] = [
  {song: yediTepe, env: yediTepeEnv},
  {song: ankara, env: ankaraEnv},
  {song: izmir, env: izmirEnv},
  {song: adana, env: adanaEnv},
];

import type {Song} from '../engine/types';
import yediTepeEnv from './yedi-tepe.env.json';
import {song as yediTepe} from './yedi-tepe';

/** Register every clip here: the song definition plus its mouth-flap envelope (tools/envelope.mjs). */
export const songs: {song: Song; env: number[]}[] = [{song: yediTepe, env: yediTepeEnv}];

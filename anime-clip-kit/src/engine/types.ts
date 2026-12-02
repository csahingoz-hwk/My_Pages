export type CameraMove = 'static' | 'push' | 'pull' | 'panL' | 'panR' | 'crane' | 'orbit';
export type Grade = 'cold' | 'warm' | 'mono' | 'dawn' | 'none';
export type Fx = 'flash' | 'speedlines' | 'lightning';

/** One character cutout placed on the stage. World units: frame is ~11.2 wide, x=0 is centre. */
export type Cast = {
  id: string;
  x?: number;
  scale?: number;
  z?: number;
  flip?: boolean;
  /** Render as a black silhouette. */
  shadow?: boolean;
  enter?: 'left' | 'right' | 'rise';
};

export type Shot = {
  /** Start time in seconds. Snapped to the nearest beat unless snap is false. Ends where the next shot starts. */
  at: number;
  snap?: boolean;
  /** Background plate name: public/<song.dir>/bg/<bg>.jpg */
  bg?: string;
  /** Polished clip (e.g. Higgsfield lipsync): public/<song.dir>/clips/<video>. Used only when listed in song.clips. */
  video?: string;
  cast?: Cast[];
  /** Whose mouth flaps and who gets the spotlight. */
  singer?: string;
  cam?: CameraMove;
  /** Painting-only shots: shift the framing up (+) or down (-), in world units (about -0.6..0.6), e.g. to keep a head in frame. */
  y?: number;
  grade?: Grade;
  fx?: Fx[];
  /** 0..1 - how hard the camera and lights hit the beat. */
  energy?: number;
  /** Show a name tag for this character id. */
  tag?: string;
};

export type Line = {
  /** [start, end] of the sung line in seconds. */
  t: [number, number];
  who: string;
  text: string;
  /** End of trailing ad-libs: the mouth keeps moving until then. */
  ad?: number;
};

export type Song = {
  id: string;
  title: string;
  subtitle?: string;
  /** Optional credit line under the title. */
  artists?: string;
  /** Folder under public/ holding song.mp3, bg/ and clips/. */
  dir: string;
  duration: number;
  fps: number;
  /** [beatIndex, seconds] pairs; beats are interpolated between them. Two pairs are enough for a steady tempo. */
  beatAnchors: [number, number][];
  /** [start, end] seconds of the opening title, and start of the end card. */
  titleAt: [number, number];
  endAt: number;
  lines: Line[];
  shots: Shot[];
  /** Polished clips that exist in clips/. Shots fall back to the 2.5D stage for anything not listed. */
  clips: string[];
};

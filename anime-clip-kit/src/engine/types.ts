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
  /** Use the rigged 3D model instead of the 2D cutout: public/characters/<id>/3d/<id>-<model>.glb. Full body, no mouth movement. */
  model?: 'idle' | 'rap' | 'walk';
  /** 3D only: turn the body, degrees (0 faces the camera, 90 faces screen right). */
  turn?: number;
  /** 3D only: move along x, world units per second (pair with model 'walk' and turn +/-90). */
  walk?: number;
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
  /**
   * Vertical (9:16) renders of painting-only shots: the camera sweeps sideways across the plate, because only about a
   * third of its width fits. `x` is the centre of the sweep and `pan` its half-length, in world units (the plate spans
   * about -11..11); `dir` 1 sweeps left to right. Defaults: centred, a wide sweep for panL/panR/orbit, a small drift otherwise.
   */
  portrait?: {x?: number; pan?: number; dir?: 1 | -1};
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
  /** Licence-plate code of the city (e.g. '34'), shown in the header of vertical shorts. */
  plate?: string;
  /** Vertical shorts cut from this clip: from/to in seconds; start on a shot boundary (see tools/shots.mts), end just after a line. */
  shorts?: {
    /** Composition and file name: <songId>-short-<name>. */
    name: string;
    from: number;
    to: number;
    /** Character id featured in this short: their stage name is shown under the header. */
    who?: string;
    /** End with the "which city next?" question as well as the full-clip tag. */
    ask?: boolean;
  }[];
  /** Vertical framing per plate name, for shots that have no `portrait` of their own. */
  portraits?: Record<string, NonNullable<Shot['portrait']>>;
  /** Signature colour of the city (plate, header), e.g. gold for 34, cyan for 06. */
  accent?: string;
  /** Polished clips that exist in clips/. Shots fall back to the 2.5D stage for anything not listed. */
  clips: string[];
};

type Anchors = [number, number][];

const seg = (a: Anchors, pick: (k: number) => boolean) => {
  for (let k = 0; k < a.length - 1; k++) {
    if (pick(k) || k === a.length - 2) return [a[k], a[k + 1]] as const;
  }
  throw new Error('beatAnchors needs at least two entries');
};

/** Time in seconds of beat i (fractional allowed). */
export const beatTime = (a: Anchors, i: number) => {
  const [[i0, t0], [i1, t1]] = seg(a, (k) => i <= a[k + 1][0]);
  return t0 + ((i - i0) * (t1 - t0)) / (i1 - i0);
};

/** Fractional beat index at time t. floor() is the beat number, the remainder is the phase. */
export const beatAt = (a: Anchors, t: number) => {
  const [[i0, t0], [i1, t1]] = seg(a, (k) => t <= a[k + 1][1]);
  return i0 + ((t - t0) * (i1 - i0)) / (t1 - t0);
};

export const snapToBeat = (a: Anchors, t: number) => beatTime(a, Math.round(beatAt(a, t)));

/** 1 on the beat, decaying to ~0 before the next one. `bar` is true on the first beat of a 4/4 bar. */
export const beatPulse = (a: Anchors, t: number) => {
  const b = beatAt(a, t);
  if (b < 0) return {beat: b, pulse: 0, bar: false};
  return {beat: b, pulse: Math.exp(-(b - Math.floor(b)) * 4.5), bar: Math.floor(b) % 4 === 0};
};

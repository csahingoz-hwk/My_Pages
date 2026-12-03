import type {Cast, Line, Song} from '../engine/types';

/** The trio with `lead` in the middle. `o` is applied to all three (e.g. {shadow: true}). */
const trio = (lead: string, o: Partial<Cast> = {}): Cast[] => {
  const [a, b] = ['beanie', 'fedora', 'bandana'].filter((id) => id !== lead);
  return [
    {id: a, x: -3.5, scale: 0.86, ...o},
    {id: b, x: 3.5, scale: 0.86, ...o},
    {id: lead, x: 0, ...o},
  ];
};
/** One singer, centre stage. */
const solo = (id: string): Cast[] => [{id, x: 0, enter: 'rise'}];
/** The 3D trio walking across the frame, lead in front. */
const walkers = (dir: 1 | -1, o: Partial<Cast> = {}): Cast[] =>
  [
    {id: 'bandana', x: -4.2 * dir, z: -0.6},
    {id: 'fedora', x: -5.6 * dir, z: -1.2},
    {id: 'beanie', x: -3.0 * dir, z: 0},
  ].map((c) => ({...c, model: 'walk' as const, turn: 90 * dir, walk: 0.75 * dir, ...o}));
/** The 3D trio standing in a row, mid-gesture. */
const crew = (lead: string, o: Partial<Cast> = {}): Cast[] =>
  trio(lead).map((c) => ({...c, x: (c.x ?? 0) * 0.62, model: 'rap' as const, ...o}));

const L = (a: number, b: number, who: string, text: string, ad?: number): Line => ({t: [a, b], who, text, ad});

// Ankara winter: dry frost, coal smoke, neon below and gecekondu on the hills.
// Line timings: Suno word alignment (captions.json). Beats: Suno analysis (93.5 BPM, A minor, 4/4).
export const song: Song = {
  id: 'ayaz-ve-neon-ankara',
  title: 'Ayaz ve Neon',
  subtitle: 'Ankara',
  dir: 'songs/ayaz-ve-neon-ankara',
  plate: '06',
  accent: '#22d3ee',
  portraits: {
    v1_mamak: {pan: 3},
    v1_spoon: {x: 1.5, pan: 1},
    v2_mothers: {x: 1.6, pan: 0.8},
    v2_wall: {x: 1.5, pan: 1},
    v1_stove: {x: 1.2, pan: 1.5},
  },
  shorts: [
    {name: 'ustat', from: 69.042, to: 86.0, who: 'fedora', ask: true},
    {name: 'sifir', from: 38.1, to: 53.6, who: 'beanie', ask: true},
    {name: 'kor', from: 117.25, to: 132.75, who: 'bandana', ask: true},
  ],
  duration: 230.83,
  fps: 24,
  // downbeats from the Suno timing map; the tempo drifts slightly between sections
  beatAnchors: [
    [0, 0.21875],
    [60, 38.3831],
    [108, 69.02692],
    [144, 92.15241],
    [184, 117.87873],
    [232, 148.69234],
    [292, 187.34135],
    [359, 230.50423],
  ],
  titleAt: [7.0, 17.3],
  endAt: 221.3,
  lines: [
    // verse 1
    L(38.21, 40.57, 'beanie', 'Sıfırın altı ayaz, keser yüzü jilet dek,'),
    L(40.57, 43.13, 'beanie', 'Mamak\'tan Çinçin\'e bak, kuru soğuk ve ekmek!'),
    L(43.15, 45.53, 'beanie', 'Aşağıda pavyonlar, renkli neon ışığı,'),
    L(45.54, 48.17, 'beanie', 'Tepede gecekondum, kırık çorba kaşığı!'),
    L(48.26, 50.75, 'beanie', 'Gri binalar soğuk, kravatlılar taş duvar,'),
    L(50.79, 53.29, 'beanie', 'Garibanın sırtından, dönüyor kirli kumar!'),
    L(53.29, 55.71, 'beanie', 'Elektro saz bağırır, şimşek çakar beynimde,'),
    L(55.90, 58.34, 'beanie', 'Yirmi yılın öfkesi, saklı yırtık cebimde!'),
    L(58.34, 60.61, 'beanie', 'Sobada kömür bitti, duman doldu odaya,'),
    L(60.74, 63.22, 'beanie', 'Bizi mahkûm ettiniz, bu karanlık kavgaya!'),
    L(63.24, 65.77, 'beanie', 'Kaşık vurur ritmi sert, dilim taramalıdır,'),
    L(65.77, 68.19, 'beanie', 'Ankara\'nın bebesi, doğuştan yaralıdır!'),
    // chorus
    L(70.29, 77.10, 'fedora', 'Bozkırın ayazında, duman tüter gecedeeen... (gecedeeen, mmm-yeah)'),
    L(77.94, 85.74, 'fedora', 'Ankara sokakları, vazgeçmez bu hecedeeen... (ooh-woah)'),
    L(85.80, 91.20, 'fedora', 'Elektro saz ağlarken, başımız dik dururuuuz... (dik dururuuuz, yeah)'),
    L(91.20, 98.16, 'fedora', 'Bize biçilen kefeni, yırtıp yere vururuuuz... (mmm-hmm, vururuuuz...)'),
    // verse 2
    L(117.36, 119.78, 'bandana', 'Kalk ayağa! Ayaz kesmez nefesi!'),
    L(119.94, 122.35, 'bandana', 'Duyulacak! Ankara\'nın gür sesi!'),
    L(122.54, 125.05, 'bandana', 'Ulus\'tan Bentderesi, pavyon ışığı yanar,'),
    L(125.08, 127.53, 'bandana', 'Mamak gecekondusu, analar evlat anar!'),
    L(127.59, 129.98, 'bandana', 'Yüksek duvar ardında, koltuk kavgası döner,'),
    L(130.08, 132.41, 'bandana', 'Bizim soğuk odada, son kömür koru söner!'),
    L(132.41, 135.07, 'bandana', 'Elektro saz vurdukça, titrer asfaltın taşı,'),
    L(135.18, 137.70, 'bandana', 'Eğilmedi kimselere, bu bozkırın dik başı!'),
    L(137.87, 140.29, 'bandana', 'Nezaret ayazında, bilendik çelik gibi,'),
    L(140.29, 142.92, 'bandana', 'Harami saltanatı, boylayacak en dibi!'),
    L(142.92, 145.31, 'bandana', 'Yaradan yargılar tek, çekil şimdi kenara,'),
    L(145.38, 148.03, 'bandana', 'Bozkırın ortasında, kapanmaz derin yara!'),
    // bridge
    L(148.19, 157.26, 'fedora', 'Ooo-woah, sirenler çalar ayazdaaan... (sert ayazdan, yeah-eh)'),
    L(157.94, 167.28, 'fedora', 'Küllerimizden doğduk biz her kanlı beyazdaaan... (mmm, beyazdaaan!)'),
    // final chorus
    L(167.99, 173.22, 'fedora', 'Bozkırın ayazında, duman tüter gecedeeen... (asla sönmeez, ooh-yeah!)'),
    L(173.22, 178.48, 'fedora', 'Ankara sokakları, vazgeçmez bu hecedeeen... (ah, hecedeeeen!)'),
    L(178.48, 183.81, 'fedora', 'Elektro saz ağlarken, başımız dik dururuuuz... (tut başını dik, woah-oh!)'),
    L(183.81, 187.37, 'fedora', 'Bize biçilen kefeni, yırtıp yere vururuuuz...'),
    // outro
    L(187.40, 195.89, 'fedora', 'Ooo-yeah... ayaz ve neoooon... (mmm-hmmm)'),
    L(198.93, 206.39, 'fedora', 'Ankara geceleriii... sakın düşme yereee...'),
  ],
  // Singing shots use the 2.5D stage until lipsync clips are added to clips/.
  shots: [
    // intro (0 - 38.2)
    {at: 0, snap: false, bg: 'steppe', cam: 'push', grade: 'cold'},
    {at: 7.0, bg: 'skyline', cam: 'pull', grade: 'cold'},
    {at: 18.44, video: 'kizilay_walk.mp4', bg: 'kizilay', cast: walkers(1), cam: 'panR', grade: 'cold'},
    {at: 25.6, bg: 'v1_mamak', cam: 'crane', grade: 'cold'},
    {at: 30.7, video: 'castle_trio.mp4', bg: 'castle', cast: crew('beanie'), cam: 'push', grade: 'cold', fx: ['flash']},
    // verse 1: beanie
    {at: 38.38, video: 'beanie_1.mp4', bg: 'street', cast: solo('beanie'), singer: 'beanie', energy: 0.6},
    {at: 43.15, bg: 'v1_mamak', cam: 'crane'},
    {at: 45.54, bg: 'v1_spoon', cam: 'push', grade: 'warm'},
    {at: 48.26, bg: 'v1_greywall', cam: 'panL', grade: 'mono'},
    {at: 53.29, bg: 'v1_saz', cam: 'orbit', fx: ['lightning'], energy: 0.9},
    {at: 55.9, bg: 'street', cast: solo('beanie'), singer: 'beanie', energy: 0.8},
    {at: 58.34, bg: 'v1_stove', cam: 'push', grade: 'warm'},
    {at: 63.24, video: 'beanie_2.mp4', bg: 'street', cast: trio('beanie'), singer: 'beanie', fx: ['speedlines'], energy: 1},
    // chorus: fedora
    {at: 69.03, video: 'fedora_1.mp4', bg: 'castle', cast: solo('fedora'), singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 77.94, bg: 'ch_streets', cam: 'crane', energy: 1},
    {at: 81.87, bg: 'ch_smoke', cam: 'panR', energy: 1},
    {at: 85.8, bg: 'castle', cast: trio('fedora'), singer: 'fedora', energy: 1},
    {at: 91.2, bg: 'ch_shroud', cam: 'pull', fx: ['flash'], energy: 1},
    // instrumental break
    {at: 97.28, bg: 'br_saz', cam: 'push', grade: 'warm'},
    {at: 107.6, video: 'rooftop_trio.mp4', bg: 'br_rooftop', cast: trio('bandana', {shadow: true}), cam: 'crane', grade: 'cold'},
    // verse 2: bandana
    {at: 117.36, video: 'bandana_1.mp4', bg: 'ulus', cast: solo('bandana'), singer: 'bandana', fx: ['flash'], energy: 0.9},
    {at: 122.54, bg: 'v2_pavyon', cam: 'panL'},
    {at: 125.08, bg: 'v2_mothers', cam: 'push', grade: 'warm'},
    {at: 127.59, bg: 'v2_wall', cam: 'pull', grade: 'mono'},
    {at: 130.08, bg: 'v1_stove', cam: 'push', grade: 'cold'},
    {at: 132.41, bg: 'v2_asphalt', cam: 'orbit', fx: ['speedlines'], energy: 1},
    {at: 135.18, bg: 'ulus', cast: solo('bandana'), singer: 'bandana', energy: 0.9},
    {at: 137.87, bg: 'v2_cell', cam: 'push', grade: 'mono'},
    {at: 142.92, video: 'bandana_2.mp4', bg: 'ulus', cast: trio('bandana'), singer: 'bandana', fx: ['flash'], energy: 1},
    // bridge: fedora
    {at: 148.19, bg: 'bg_sirens', cam: 'push', grade: 'cold', fx: ['flash']},
    {at: 153.86, bg: 'castle', cast: solo('fedora'), singer: 'fedora', energy: 0.7},
    {at: 157.94, bg: 'bg_dawn', cam: 'crane', grade: 'dawn'},
    // final chorus: fedora
    {at: 168.0, video: 'fedora_2.mp4', bg: 'castle', cast: trio('fedora'), singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 173.22, bg: 'fc_crowd', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 178.48, bg: 'ch_smoke', cam: 'push', energy: 1},
    {at: 181.5, bg: 'castle', cast: solo('fedora'), singer: 'fedora', energy: 1},
    {at: 183.81, bg: 'ch_shroud', cam: 'pull', fx: ['flash'], energy: 1},
    // outro
    {at: 187.4, video: 'street_walkaway.mp4', bg: 'kizilay', cast: trio('fedora', {shadow: true, scale: 0.8}), cam: 'push', grade: 'cold'},
    {at: 197.36, bg: 'out_neon', cam: 'pull', grade: 'cold'},
    {at: 207.96, video: 'skyline_sit.mp4', bg: 'skyline', cast: trio('fedora', {shadow: true, scale: 0.7}), cam: 'panR', grade: 'cold'},
    {at: 221.3, bg: 'steppe', cam: 'pull', grade: 'cold'},
  ],
  // AI video shots: lipsync close-ups (fal MiniMax H3 Max lip-sync, closeup stills + vocals) and trio shots (Higgsfield MiniMax H3 from stills/). Unlisted shots fall back to the stage.
  clips: ['beanie_1.mp4', 'beanie_2.mp4', 'fedora_1.mp4', 'bandana_1.mp4', 'bandana_2.mp4', 'fedora_2.mp4', 'kizilay_walk.mp4', 'castle_trio.mp4', 'rooftop_trio.mp4', 'street_walkaway.mp4', 'skyline_sit.mp4'],
};

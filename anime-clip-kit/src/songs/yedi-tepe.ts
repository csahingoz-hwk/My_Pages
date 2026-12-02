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

const L = (a: number, b: number, who: string, text: string, ad?: number): Line => ({t: [a, b], who, text, ad});

export const song: Song = {
  id: 'yedi-tepe',
  title: 'Yedi Tepe Karanlık',
  subtitle: 'İstanbul',
  dir: 'songs/yedi-tepe',
  duration: 236.42,
  fps: 24,
  // from the Suno timing map (95.7 BPM, tempo drifts slightly)
  beatAnchors: [
    [0, 0.41986],
    [100, 63.22394],
    [180, 113.24644],
    [312, 195.61383],
    [340, 213.56191],
    [376, 236.05991],
  ],
  titleAt: [2.4, 10.2],
  endAt: 226,
  lines: [
    // verse 1
    L(19.95, 23.2, 'beanie', 'Gece üç Tarlabaşı, ıslak yine kaldırım'),
    L(24.79, 28.32, 'beanie', 'Tepemde kara bulut, beynimde bin yıldırım!'),
    L(29.66, 32.36, 'beanie', 'Karşıda yalı parlar, burada sönük lamba'),
    L(32.56, 34.83, 'beanie', 'Yedi tepe üstüme, çöküyor damla damla!'),
    L(34.93, 37.17, 'beanie', "Vapur düdüğü çalar, sis iner Haliç'ime"),
    L(37.18, 39.64, 'beanie', 'Kanun teli jilet dek, saplanır bak içime!'),
    L(39.65, 42.12, 'beanie', "Kuştepe'den Bağcılar, hep aynı kırık camlar"),
    L(42.13, 44.56, 'beanie', 'Soframızdan ekmeği, çaldı kravatlılar!'),
    L(44.57, 46.97, 'beanie', 'Cüzdanda son bozukluk, kafamda tilki döner'),
    L(46.98, 49.5, 'beanie', 'Sabrımın sigortası, bu gece kesin söner!'),
    L(49.51, 52.34, 'beanie', 'Kalemim barut kokar, kelimem kurşun gibi'),
    L(52.57, 55.17, 'beanie', "İstanbul'un altında, kaynıyor kuyu dibi!"),
    // chorus 1
    L(60.96, 68.6, 'fedora', 'Üç gölge yedi tepe, uyumaz bu sokaklar', 70.93),
    L(71.09, 78.55, 'fedora', "Boğaz'ın sularında, yıkanır tüm günahlar", 80.38),
    L(80.85, 85.39, 'fedora', 'Kanun ağlar derinden, başımız dik çıkarız', 87.61),
    L(87.77, 90.58, 'fedora', 'Bu sisli labirentin, duvarını yıkarız', 98.06),
    // verse 2
    L(112.31, 115.35, 'bandana', 'Bak gözüme! Sis dağılır, gerçek kalır!'),
    L(115.39, 117.78, 'bandana', 'Vur masaya! Bu sokaklar hakkın alır!'),
    L(117.89, 120.46, 'bandana', "Boğaz'daki yalılarda şampanyalar patlarken"),
    L(120.47, 122.91, 'bandana', 'Dolapdere yokuşunda garibanlar ağlarken!'),
    L(122.92, 125.37, 'bandana', 'Eminönü iskelesi, sırtımızda küfe var'),
    L(125.42, 127.83, 'bandana', 'Yedi tepenin altında dinmeyen bir öfke var!'),
    L(127.84, 130.27, 'bandana', 'Kanun vurur telden tele, ud derdimi anlatır'),
    L(130.35, 132.82, 'bandana', 'Kravatlı haramiler her köşeyi kanatır!'),
    L(132.88, 135.7, 'bandana', 'Kaç genç düştü betonlara, faili meçhul diye'),
    L(135.72, 137.97, 'bandana', 'Üstünü örtemezsiniz kader böyleymiş diye!'),
    L(137.98, 140.62, 'bandana', 'Sadece Yaradan yargılar, çekil şimdi yolumdan'),
    L(140.7, 143.61, 'bandana', "Galata'dan haykırırım, koparamazsın dalımdan!"),
    // bridge
    L(146.58, 154.39, 'fedora', 'Ooo, vapurlar ağlar uzaktan', 156.79),
    L(157.2, 160.65, 'fedora', 'Küllerimizden doğduk her sisli şafaktan', 162.97),
    // final chorus
    L(163.45, 168.82, 'fedora', 'Üç gölge yedi tepe, uyumaz bu sokaklar', 173.4),
    L(173.42, 178.49, 'fedora', "Boğaz'ın sularında, yıkanır tüm günahlar", 181.63),
    L(183.41, 188.24, 'fedora', 'Kanun ağlar derinden, başımız dik çıkarız', 190.47),
    L(193.38, 197.84, 'fedora', 'Bu sisli labirentin, duvarını yıkarız'),
    // outro
    L(199.71, 203.87, 'fedora', 'Yedi tepe karanlık', 206.87),
    L(206.98, 214.34, 'fedora', 'İstanbul geceleri, sakın düşme yere'),
  ],
  shots: [
    // intro
    {at: 0, snap: false, bg: 'skyline', cam: 'push', grade: 'cold', fx: ['lightning']},
    {at: 5.46, bg: 'bosphorus', cam: 'panR', grade: 'cold'},
    {at: 10.5, bg: 'barrel', cast: trio('fedora', {shadow: true}), cam: 'pull', grade: 'warm'},
    {at: 15.56, bg: 'street', cast: [{id: 'beanie', x: 0.6, enter: 'left'}], cam: 'push'},
    // verse 1 - beanie
    {at: 19.9, video: 'beanie_1.mp4', bg: 'street', cast: [{id: 'beanie', scale: 1.25}], singer: 'beanie', cam: 'push', energy: 0.6},
    {at: 23.5, bg: 'street', cast: [{id: 'beanie', x: -2.2}], singer: 'beanie', cam: 'orbit', fx: ['lightning']},
    {at: 29.4, bg: 'bosphorus', cast: [{id: 'beanie', x: -2.8, scale: 0.95}], singer: 'beanie', cam: 'panR'},
    {at: 34.9, bg: 'pier', cast: [{id: 'beanie', x: 2.6, flip: true}], singer: 'beanie', cam: 'panL'},
    {at: 39.6, bg: 'street', cast: [{id: 'beanie', scale: 1.3}], singer: 'beanie', cam: 'push', grade: 'mono'},
    {at: 44.57, video: 'beanie_2.mp4', bg: 'barrel', cast: [{id: 'beanie', x: -1.5, scale: 1.1}], singer: 'beanie', cam: 'orbit', grade: 'warm', energy: 0.8},
    {at: 49.5, bg: 'skyline', cast: [{id: 'beanie', scale: 1.05}], singer: 'beanie', cam: 'crane', fx: ['speedlines'], energy: 0.9},
    {at: 55.5, bg: 'barrel', cast: trio('fedora', {shadow: true}), cam: 'push', grade: 'warm', fx: ['flash']},
    // chorus 1 - fedora
    {at: 60.7, video: 'fedora_1.mp4', bg: 'bosphorus', cast: [{id: 'fedora', scale: 1.2}], singer: 'fedora', cam: 'push', fx: ['flash'], energy: 1},
    {at: 71.0, bg: 'bosphorus', cast: trio('fedora'), singer: 'fedora', cam: 'panR', energy: 1},
    {at: 80.75, bg: 'galata', cast: trio('fedora'), singer: 'fedora', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 87.65, bg: 'skyline', cast: trio('fedora'), singer: 'fedora', cam: 'pull', fx: ['flash'], energy: 1},
    // break
    {at: 98.2, bg: 'barrel', cast: trio('bandana', {shadow: true}), cam: 'orbit', grade: 'warm'},
    {at: 105.76, bg: 'galata', cast: [{id: 'bandana', x: 0.8, enter: 'right'}], cam: 'push'},
    // verse 2 - bandana
    {at: 112.2, video: 'bandana_1.mp4', bg: 'galata', cast: [{id: 'bandana', scale: 1.25}], singer: 'bandana', cam: 'push', fx: ['flash'], energy: 0.8},
    {at: 117.85, bg: 'bosphorus', cast: [{id: 'bandana', x: 2.6}], singer: 'bandana', cam: 'panL'},
    {at: 122.9, bg: 'pier', cast: [{id: 'bandana', x: -2.6}], singer: 'bandana', cam: 'panR'},
    {at: 127.84, bg: 'barrel', cast: [{id: 'bandana', x: -2.4, scale: 1.05}], singer: 'bandana', cam: 'orbit', grade: 'warm'},
    {at: 132.85, bg: 'street', cast: [{id: 'bandana', scale: 1.3}], singer: 'bandana', cam: 'push', grade: 'mono'},
    {at: 137.98, video: 'bandana_2.mp4', bg: 'galata', cast: [{id: 'bandana', scale: 1.15}], singer: 'bandana', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 143.8, bg: 'skyline', cast: trio('fedora', {shadow: true}), cam: 'pull', fx: ['lightning']},
    // bridge - fedora
    {at: 146.4, bg: 'pier', cast: [{id: 'fedora', scale: 1.15}], singer: 'fedora', cam: 'push', grade: 'cold'},
    {at: 157.0, bg: 'skyline', cast: trio('fedora', {enter: 'rise'}), singer: 'fedora', cam: 'crane', grade: 'dawn'},
    // final chorus
    {at: 163.2, video: 'fedora_2.mp4', bg: 'bosphorus', cast: [{id: 'fedora', scale: 1.2}], singer: 'fedora', cam: 'push', fx: ['flash'], energy: 1},
    {at: 173.4, bg: 'bosphorus', cast: trio('fedora'), singer: 'fedora', cam: 'panL', energy: 1},
    {at: 183.2, bg: 'galata', cast: trio('fedora'), singer: 'fedora', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 193.1, bg: 'street', cast: trio('fedora'), singer: 'fedora', cam: 'pull', fx: ['flash'], energy: 1},
    // outro
    {at: 199.4, bg: 'skyline', cast: [{id: 'fedora', scale: 1.2}], singer: 'fedora', cam: 'push', grade: 'cold'},
    {at: 206.9, bg: 'barrel', cast: trio('fedora'), singer: 'fedora', cam: 'pull', grade: 'warm'},
    {at: 214.8, bg: 'bosphorus', cast: trio('fedora', {shadow: true, scale: 0.7}), cam: 'panR', grade: 'cold'},
    {at: 225.4, bg: 'skyline', cam: 'pull', grade: 'cold'},
  ],
  // polished Higgsfield clips present in public/songs/yedi-tepe/clips/ (remove a name to fall back to the 2.5D stage)
  clips: ['beanie_1.mp4', 'beanie_2.mp4', 'fedora_1.mp4', 'bandana_1.mp4', 'bandana_2.mp4', 'fedora_2.mp4'],
};

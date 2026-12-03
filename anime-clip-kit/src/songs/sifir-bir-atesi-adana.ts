import type {Line, Song} from '../engine/types';

const L = (a: number, b: number, who: string, text: string, ad?: number): Line => ({t: [a, b], who, text, ad});

// Adana in high summer: 45 °C nights, Taşköprü and the Seyhan, Hürriyet rooftops, Kiremithane, Çukurova cotton.
// Line timings: Suno word alignment (captions.json). Beats: Suno analysis (95.6 BPM, C minor).
// Every shot with characters is an AI video clip (see README "AI video shots"); the rest are story stills.
export const song: Song = {
  id: 'sifir-bir-atesi-adana',
  title: 'Sıfır Bir Ateşi',
  subtitle: 'Adana',
  dir: 'songs/sifir-bir-atesi-adana',
  plate: '01',
  accent: '#EE0F1F',
  portraits: {
    v1_asphalt: {x: 1.2, pan: 1},
    v2_contrast: {pan: 5, dir: 1},
    v2_factory: {x: 2.5, pan: 2.5},
    ch_shroud: {x: 1.5, pan: 3.5, dir: 1},
    bg_smoke: {pan: 4.5, dir: 1},
    taskopru: {x: 2, pan: 3.5},
  },
  shorts: [
    {name: 'ustat', from: 61.208, to: 78.8, who: 'fedora', ask: true},
    {name: 'sifir', from: 30.083, to: 45.9, who: 'beanie', ask: true},
    {name: 'kor', from: 111.85, to: 127.95, who: 'bandana', ask: true},
  ],
  duration: 235.22,
  fps: 24,
  beatAnchors: [
    [0, 0.1851],
    [98, 61.19481],
    [143, 89.32471],
    [156, 97.52186],
    [224, 140.17049],
    [316, 198.02779],
    [328, 205.73983],
    [374, 234.81646],
  ],
  titleAt: [3.9, 14.5],
  endAt: 223.4,
  lines: [
    // verse 1
    L(30.34, 33.32, 'beanie', 'Kırk beş derece sıcak, asfalt erir tabanda,'),
    L(33.32, 35.89, 'beanie', 'Hürriyet Mahallesi, barut kokar her yanda!'),
    L(35.98, 38.38, 'beanie', 'Dam üstünde tahtalar, uykusuzdur geceler,'),
    L(38.38, 40.64, 'beanie', 'Dilimden ateş çıkar, mermi gibi heceler!'),
    L(40.69, 43.06, 'beanie', 'Tarlada pamuk bitti, elde kaldı nasırlar,'),
    L(43.14, 45.54, 'beanie', 'Bize reva görülen, hep karanlık asırlar!'),
    L(45.62, 48.02, 'beanie', 'Yüreğir\'den Seyhan\'a, zurna yanık çalıyor,'),
    L(48.10, 50.50, 'beanie', 'Kravatlı haramiler, hakkımızı alıyor!'),
    L(50.53, 53.00, 'beanie', 'Sabır taşı çatladı, şalter attı kafamda,'),
    L(53.07, 55.40, 'beanie', 'Korku nedir aramam, en tehlikeli anda!'),
    L(55.40, 57.97, 'beanie', 'Mey üfler dertli dertli, bas titretir camları,'),
    L(57.97, 60.68, 'beanie', 'Sıfır Bir\'in içinden, duyun bu çığlıkları!'),
    // chorus
    L(61.36, 69.59, 'fedora', 'Çukurova sıcağı, yakar kavurur teniii... (yakar teni, mmm-yeah)'),
    L(71.34, 78.42, 'fedora', 'Sıfır Bir sokakları, yırtıp atar kefeniii... (ooh-woah)'),
    L(81.47, 86.48, 'fedora', 'Yanık mey inledikçe, başımız dik dururuuuz... (dik dururuuuz, yeah)'),
    L(86.48, 97.62, 'fedora', 'Haraminin tahtını, yerden yere vururuuuz... (mmm-hmm, vururuuuz...)'),
    // verse 2
    L(111.97, 114.57, 'bandana', 'Bak gözüme! Sıcak yakmaz bu yüreği!'),
    L(114.61, 116.95, 'bandana', 'Vur masaya! Bükülmez halkın bileği!'),
    L(116.95, 119.73, 'bandana', 'Ziyapaşa bulvarında, son model cipler geçer,'),
    L(119.75, 122.18, 'bandana', 'Kiremithane genci, dertten zehirler içer!'),
    L(122.30, 125.10, 'bandana', 'Pamuk tarlası kurudu, fabrikada terimiz,'),
    L(125.10, 127.57, 'bandana', 'Bize kefen biçenlere, dar gelecek yerimiz!'),
    L(127.57, 130.05, 'bandana', 'Zurna çalar şahlanır, darbuka güm güm vurur,'),
    L(130.05, 132.32, 'bandana', 'Sıfır Bir\'in çocuğu, ateş içinde durur!'),
    L(132.32, 135.12, 'bandana', 'Taşköprü\'nün üstünden, yankılanır bu isyan,'),
    L(135.12, 137.61, 'bandana', 'Kravatlı haramiler, edecek bir gün ziyan!'),
    L(137.66, 140.05, 'bandana', 'Yaradan yargılar tek, çekil şimdi kenara,'),
    L(140.17, 142.45, 'bandana', 'Adana\'nın bağrında, kapanmaz derin yara!'),
    // bridge
    L(151.19, 157.85, 'fedora', 'Ooo-woah, dumanlar tüter ovadaaan... (kızgın ovadan, yeah-eh)'),
    L(158.01, 167.82, 'fedora', 'Küllerimizden doğduk biz her ateşli kavgadaaan... (mmm, kavgadaaan!)'),
    // final chorus
    L(168.05, 174.52, 'fedora', 'Çukurova sıcağı, yakar kavurur teniii... (asla sönmeez, ooh-yeah!)'),
    L(178.06, 185.84, 'fedora', 'Sıfır Bir sokakları, yırtıp atar kefeniii... (ah, kefeniiii!)'),
    L(188.20, 194.28, 'fedora', 'Yanık mey inledikçe, başımız dik dururuuuz... (tut başını dik, woah-oh!)'),
    L(198.06, 202.76, 'fedora', 'Haraminin tahtını, yerden yere vururuuuz...'),
    // outro
    L(207.32, 214.22, 'fedora', 'Ooo-yeah... Sıfır Bir ateşiii... (mmm-hmmm)'),
    L(216.15, 222.55, 'fedora', 'Adana geceleriii... sakın düşme yereee...'),
  ],
  shots: [
    // intro (0 - 30.3)
    {at: 0, snap: false, bg: 'cukurova', cam: 'push', grade: 'warm'},
    {at: 6.41, bg: 'taskopru', cam: 'panR', grade: 'warm'},
    {at: 11.4, video: 'taskopru_walk.mp4', bg: 'taskopru'},
    {at: 18.86, bg: 'ziyapasa', cam: 'push'},
    {at: 23.84, video: 'saat_trio.mp4', bg: 'saat'},
    // verse 1: beanie
    {at: 30.34, video: 'beanie_1.mp4', bg: 'hurriyet', singer: 'beanie', energy: 0.7},
    {at: 35.98, bg: 'v1_asphalt', cam: 'push', grade: 'warm'},
    {at: 38.38, bg: 'hurriyet', cam: 'crane'},
    {at: 40.69, bg: 'v1_cotton', cam: 'pull', grade: 'warm'},
    {at: 43.14, bg: 'cukurova', cam: 'panR', grade: 'warm'},
    {at: 45.62, bg: 'v1_zurna', cam: 'push', grade: 'warm'},
    {at: 48.1, bg: 'ziyapasa', cam: 'panL', grade: 'mono'},
    {at: 50.53, bg: 'v1_breaker', cam: 'push', fx: ['flash'], energy: 1},
    {at: 53.07, video: 'beanie_2.mp4', bg: 'hurriyet', singer: 'beanie', fx: ['speedlines'], energy: 1},
    {at: 57.97, bg: 'v1_bass', cam: 'orbit', energy: 1},
    // chorus: fedora
    {at: 61.36, video: 'fedora_1.mp4', bg: 'taskopru', singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 71.34, bg: 'bg_smoke', cam: 'crane', energy: 1},
    {at: 76.2, bg: 'ch_shroud', cam: 'push', energy: 1},
    {at: 81.47, bg: 'taskopru', cam: 'pull', energy: 1},
    {at: 86.48, bg: 'fc_crowd', cam: 'crane', fx: ['flash'], energy: 1},
    {at: 92.49, bg: 'saat', cam: 'push', energy: 0.7},
    // instrumental break
    {at: 97.52, video: 'rooftop_trio.mp4', bg: 'hurriyet'},
    {at: 107.56, bg: 'kiremithane', cam: 'panR'},
    // verse 2: bandana
    {at: 111.97, video: 'bandana_1.mp4', bg: 'kiremithane', singer: 'bandana', fx: ['flash'], energy: 0.9},
    {at: 116.95, bg: 'ziyapasa', cam: 'panL'},
    {at: 119.75, bg: 'v2_contrast', cam: 'push'},
    {at: 122.3, bg: 'v2_factory', cam: 'push', grade: 'mono'},
    {at: 125.1, bg: 'ch_shroud', cam: 'pull'},
    {at: 127.57, bg: 'v1_zurna', cam: 'orbit', fx: ['speedlines'], energy: 1},
    {at: 130.05, bg: 'bg_smoke', cam: 'crane', energy: 1},
    {at: 132.32, bg: 'taskopru', cam: 'push', fx: ['flash'], energy: 1},
    {at: 135.12, bg: 'ziyapasa', cam: 'pull', grade: 'mono'},
    {at: 137.66, video: 'bandana_2.mp4', bg: 'kiremithane', singer: 'bandana', fx: ['speedlines'], energy: 1},
    {at: 142.69, bg: 'fc_crowd', cam: 'crane'},
    // bridge: fedora
    {at: 151.19, bg: 'bg_smoke', cam: 'push', grade: 'warm'},
    {at: 158.01, bg: 'cukurova', cam: 'pull', grade: 'warm'},
    {at: 162.8, bg: 'bg_dawn', cam: 'crane', grade: 'dawn'},
    // final chorus: fedora
    {at: 168.05, video: 'fedora_2.mp4', bg: 'taskopru', singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 174.11, bg: 'fc_crowd', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 178.06, bg: 'ch_shroud', cam: 'push', energy: 1},
    {at: 183.55, bg: 'saat', cam: 'pull', energy: 1},
    {at: 188.2, bg: 'bg_smoke', cam: 'panR', energy: 1},
    {at: 194.24, bg: 'taskopru', cam: 'push', fx: ['flash'], energy: 1},
    // outro
    {at: 198.03, video: 'cukurova_walk.mp4', bg: 'cukurova'},
    {at: 209.52, video: 'dawn_sit.mp4', bg: 'bg_dawn'},
    {at: 223.46, bg: 'bg_dawn', cam: 'pull', grade: 'dawn'},
  ],
  // lipsync close-ups (fal MiniMax H3 Max lip-sync) and trio shots (Higgsfield MiniMax H3), all from stills/
  clips: ['beanie_1.mp4', 'beanie_2.mp4', 'fedora_1.mp4', 'bandana_1.mp4', 'bandana_2.mp4', 'fedora_2.mp4', 'taskopru_walk.mp4', 'saat_trio.mp4', 'rooftop_trio.mp4', 'cukurova_walk.mp4', 'dawn_sit.mp4'],
};

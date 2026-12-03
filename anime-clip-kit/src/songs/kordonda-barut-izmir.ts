import type {Line, Song} from '../engine/types';

const L = (a: number, b: number, who: string, text: string, ad?: number): Line => ({t: [a, b], who, text, ad});

// İzmir at night: imbat wind off the bay, Kordon, Konak clock tower, Basmane, Tepecik, Kemeraltı.
// Line timings: Suno word alignment (captions.json). Beats: Suno analysis (93 BPM, C minor, 4/4).
// Every shot with characters is an AI video clip (see README "AI video shots"); the rest are story stills.
export const song: Song = {
  id: 'kordonda-barut-izmir',
  title: "Kordon'da Barut",
  subtitle: 'İzmir',
  dir: 'songs/kordonda-barut-izmir',
  plate: '35',
  accent: '#F52AB6',
  portraits: {
    v1_hotel: {x: 0.5, pan: 3},
    v1_bead: {x: 0.5, pan: 2.5},
    v1_clarinet: {pan: 3.5},
    v1_chair: {x: -0.8, pan: 1.5},
    v2_contrast: {x: 0.3, pan: 4.5, dir: 1},
    ch_ash: {x: 1, pan: 3.5, dir: 1},
    bay: {pan: 3},
  },
  shorts: [
    {name: 'ustat', from: 72.4, to: 88.3, who: 'fedora', ask: true},
    {name: 'sifir', from: 40.8, to: 56.9, who: 'beanie', ask: true},
    {name: 'kor', from: 113.167, to: 129.25, who: 'bandana', ask: true},
  ],
  duration: 221.64,
  fps: 24,
  beatAnchors: [
    [0, 0.35744],
    [64, 41.62306],
    [112, 72.50521],
    [176, 113.80732],
    [240, 155.10247],
    [300, 193.81688],
    [343, 221.62666],
  ],
  titleAt: [4.0, 15.5],
  endAt: 212.5,
  lines: [
    // verse 1
    L(40.91, 43.63, 'beanie', 'Kordonboyu süslüdür, arkası kırık izbe,'),
    L(43.72, 46.17, 'beanie', 'Turiste mavi boncuk, bize kelepçe rütbe!'),
    L(46.21, 48.69, 'beanie', 'Basmane otelinde, çürürken onca umut,'),
    L(48.74, 51.29, 'beanie', 'İmbat rüzgârı bile, kokuyor artık barut!'),
    L(51.31, 54.07, 'beanie', 'Tepecik dar sokaklar, klarnet yanık üfler,'),
    L(54.23, 56.59, 'beanie', 'Bize masal okuyan, koltuğunda keyifler!'),
    L(56.59, 58.95, 'beanie', 'Cümbüşün teli keskin, dilim ondan ustura,'),
    L(58.95, 61.48, 'beanie', 'Eşrefpaşa sokağı, bakmayız hiç kusura!'),
    L(61.57, 64.09, 'beanie', 'Cep delik gömlek eski, gözümüzde kara kin,'),
    L(64.16, 66.65, 'beanie', 'Bizi yok sayan piçler, şimdi köşeye çekil!'),
    L(66.67, 69.23, 'beanie', 'Zeybek gibi ağırız, patlarsak tufan kopar,'),
    L(69.23, 72.10, 'beanie', 'Kalemim her satırda, maskenizi parçalar!'),
    // chorus
    L(72.48, 77.95, 'fedora', 'Kordon\'un rüzgârında, savrulur bu külleriiiz... (savrulur, mmm-yeah)'),
    L(77.95, 82.95, 'fedora', 'İzmir\'in dar sokağı, eğilmez hiç dizleriiiz... (ooh-woah)'),
    L(82.95, 88.00, 'fedora', 'Klarnet yanık üfler, başımız dik çıkarııız... (dik çıkarııız, yeah)'),
    L(88.00, 97.81, 'fedora', 'Zeybek gibi doğrulup, bu düzeni yıkarııız... (mmm-hmm, yıkarııız...)'),
    // verse 2
    L(113.48, 115.89, 'bandana', 'Bak gözüme! İmbat esmez bu sokağa!'),
    L(116.01, 118.41, 'bandana', 'Kalk ayağa! Selam durmam kirli ağa!'),
    L(118.62, 121.23, 'bandana', 'Alsancak\'ta kadehler, sabaha dek çınlarken,'),
    L(121.25, 123.73, 'bandana', 'Kadifekale sırtı, ekmek diye inlerken!'),
    L(123.73, 126.33, 'bandana', 'Kemeraltı esnafı, kepengi erken çeker,'),
    L(126.39, 128.89, 'bandana', 'Garibanın alnından, damla damla kan döker!'),
    L(128.93, 131.38, 'bandana', 'Klarnetin nefesi, ciğerimi dağlıyor,'),
    L(131.41, 134.01, 'bandana', 'Basmane otelinde, kaç yetim can ağlıyor!'),
    L(134.01, 136.61, 'bandana', 'Zeybek dizini vurdu, sarsıldı koca meydan,'),
    L(136.74, 139.09, 'bandana', 'Bize pusu kuranlar, çıkamaz bu kavgadan!'),
    L(139.09, 141.44, 'bandana', 'Yaradan yargılar tek, çekil şimdi kenara,'),
    L(141.53, 144.86, 'bandana', 'Kordon\'un ortasında, kapanmaz derin yara!'),
    // bridge
    L(152.11, 160.53, 'fedora', 'Ooo-woah, imbat eser limandaaan... (boş limandan, yeah-eh)'),
    L(160.53, 165.12, 'fedora', 'Küllerimizden doğduk biz her karanlık dumandaaan... (mmm, dumandaaan!)'),
    // final chorus
    L(165.36, 170.83, 'fedora', 'Kordon\'un rüzgârında, savrulur bu külleriiiz... (asla sönmeez, ooh-yeah!)'),
    L(170.83, 175.81, 'fedora', 'İzmir\'in dar sokağı, eğilmez hiç dizleriiiz... (ah, dizleriiiiz!)'),
    L(175.92, 180.96, 'fedora', 'Klarnet yanık üfler, başımız dik çıkarııız... (tut başını dik, woah-oh!)'),
    L(180.96, 185.00, 'fedora', 'Zeybek gibi doğrulup, bu düzeni yıkarııız...'),
    // outro
    L(185.45, 193.77, 'fedora', 'Ooo-yeah... Kordon\'da baruuuut... (mmm-hmmm)'),
    L(193.77, 199.41, 'fedora', 'İzmir geceleriii... sakın düşme yereee...'),
  ],
  shots: [
    // intro (0 - 40.9)
    {at: 0, snap: false, bg: 'bay', cam: 'push', grade: 'cold'},
    {at: 9.36, bg: 'kordon', cam: 'panR'},
    {at: 18.38, video: 'kordon_walk.mp4', bg: 'kordon'},
    {at: 25.8, bg: 'kemeralti', cam: 'push', grade: 'warm'},
    {at: 31.3, video: 'konak_trio.mp4', bg: 'konak'},
    // verse 1: beanie
    {at: 40.98, video: 'beanie_1.mp4', bg: 'tepecik', singer: 'beanie', energy: 0.7},
    {at: 46.21, bg: 'v1_hotel', cam: 'push', grade: 'warm'},
    {at: 48.74, bg: 'v1_bead', cam: 'panR'},
    {at: 51.31, bg: 'v1_clarinet', cam: 'push', grade: 'warm'},
    {at: 54.23, bg: 'v1_chair', cam: 'pull', grade: 'mono'},
    {at: 56.59, bg: 'tepecik', cam: 'crane'},
    {at: 61.57, video: 'beanie_2.mp4', bg: 'tepecik', singer: 'beanie', energy: 0.9},
    {at: 66.67, bg: 'zeybek', cam: 'push', fx: ['flash'], energy: 1},
    {at: 69.23, bg: 'v1_mask', cam: 'orbit', fx: ['speedlines'], energy: 1},
    // chorus: fedora
    {at: 72.48, video: 'fedora_1.mp4', bg: 'konak', singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 82.95, bg: 'ch_ash', cam: 'panL', energy: 1},
    {at: 88.0, bg: 'bay', cam: 'crane', energy: 1},
    {at: 93.16, bg: 'kordon', cam: 'push', fx: ['flash'], energy: 0.8},
    // instrumental break
    {at: 97.81, video: 'bay_trio.mp4', bg: 'bay'},
    {at: 108.65, bg: 'kemeralti', cam: 'panR', grade: 'warm'},
    // verse 2: bandana
    {at: 113.48, video: 'bandana_1.mp4', bg: 'basmane', singer: 'bandana', fx: ['flash'], energy: 0.9},
    {at: 118.62, bg: 'v2_contrast', cam: 'panL'},
    {at: 123.73, bg: 'kemeralti', cam: 'push', grade: 'mono'},
    {at: 126.39, bg: 'basmane', cam: 'crane'},
    {at: 128.93, bg: 'v1_clarinet', cam: 'pull', grade: 'warm'},
    {at: 131.41, bg: 'v1_hotel', cam: 'push', grade: 'mono'},
    {at: 134.01, bg: 'zeybek', cam: 'push', fx: ['flash'], energy: 1},
    {at: 136.74, bg: 'basmane', cam: 'panR'},
    {at: 139.09, video: 'bandana_2.mp4', bg: 'basmane', singer: 'bandana', fx: ['speedlines'], energy: 1},
    {at: 144.86, bg: 'fc_crowd', cam: 'crane', grade: 'cold'},
    // bridge: fedora
    {at: 152.11, bg: 'bg_pier', cam: 'push', grade: 'cold'},
    {at: 157.03, bg: 'kordon', cam: 'pull', grade: 'cold'},
    {at: 160.53, bg: 'bg_dawn', cam: 'crane', grade: 'dawn'},
    // final chorus: fedora
    {at: 165.36, video: 'fedora_2.mp4', bg: 'konak', singer: 'fedora', fx: ['flash'], energy: 1},
    {at: 170.83, bg: 'fc_crowd', cam: 'crane', fx: ['speedlines'], energy: 1},
    {at: 175.92, bg: 'ch_ash', cam: 'push', energy: 1},
    {at: 180.96, bg: 'konak', cam: 'pull', fx: ['flash'], energy: 1},
    // outro
    {at: 185.45, video: 'kemeralti_walk.mp4', bg: 'kemeralti'},
    {at: 195.75, bg: 'bay', cam: 'pull', grade: 'cold'},
    {at: 199.01, video: 'dawn_sit.mp4', bg: 'bg_dawn'},
    {at: 212.59, bg: 'bg_dawn', cam: 'pull', grade: 'dawn'},
  ],
  // lipsync close-ups (fal MiniMax H3 Max lip-sync) and trio shots (Higgsfield MiniMax H3), all from stills/
  clips: ['beanie_1.mp4', 'beanie_2.mp4', 'fedora_1.mp4', 'bandana_1.mp4', 'bandana_2.mp4', 'fedora_2.mp4', 'kordon_walk.mp4', 'konak_trio.mp4', 'bay_trio.mp4', 'kemeralti_walk.mp4', 'dawn_sit.mp4'],
};

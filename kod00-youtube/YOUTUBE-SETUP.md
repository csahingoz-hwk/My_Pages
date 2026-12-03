# KOD 00: YouTube setup kit

Mirrors kod-00.lovable.app: same fonts (Anton, Space Grotesk, the site's slashed-zero JetBrains Mono), colours
(gold `#E4B750`, red `#EE0F1F`, pink `#F52AB6`, ink `#030713`) and copy. Files are in `out/`.

| File | Where it goes in YouTube Studio | Size |
|---|---|---|
| `profile.png` | Customisation → Branding → Picture | 800×800 |
| `banner.png` | Customisation → Branding → Banner image | 2560×1440 (logo inside the 1546×423 safe area) |
| `watermark.png` | Customisation → Branding → Video watermark (show: entire video) | 300×300, transparent |
| `thumb-34-istanbul.png` … `thumb-01-adana.png` | Each video → Details → Thumbnail | 1280×720 |
| `playlist-sehir-sarkilari.png` | Playlist → edit → thumbnail (if offered) | 1280×720 |
| `banner-safe-area-check.png` | Not uploaded; shows what each device crops | — |

Re-render after edits: `node render.mjs` (edit `templates.html`).

---

## Channel

**Name:** KOD 00 **Handle:** @kod00music

**Description** (Customisation → Basic info):

```
Türkiye'nin plakaları 01'den başlar. Biz sıfırdan, kendi evrenimizi kurduk.

KOD 00 — Henüz Dinlemediğin En İyi Türkçe Rap.

Üç ses, bir ekip:
❄ SIFIR — Verse 1, hızlı rap. Lakap: Buz.
🔥 KOR — Verse 2, sert sing-rap. Lakap: Köz.
🎷 ÜSTAT — Nakarat, köprü, kapanış (gospel-blues). Lakap: Duman.

SERİ 01 — ŞEHİR ŞARKILARI
TR34 İstanbul · TR06 Ankara · TR35 İzmir · TR01 Adana
Dört plaka, dört gece, dört hikâye.

Plaka kodu yok. Haritada yok.
```

**Links** (Basic info → Links): `KOD 00 Evreni` → https://kod-00.lovable.app

**Channel keywords** (Settings → Channel → Basic info):
`KOD 00, kod00, türkçe rap, anime rap, şehir şarkıları, türkçe hip hop, istanbul rap, ankara rap, izmir rap, adana rap, anime klip`

**Home tab layout** (Customisation → Layout):
1. Featured video for returning subscribers: newest city clip.
2. Channel trailer for non-subscribers: İSTANBUL — Yedi Tepe.
3. Featured section: playlist **ŞEHİR ŞARKILARI**.
4. Featured section: Shorts.

---

## Playlist: ŞEHİR ŞARKILARI

```
SERİ 01 — Dört plaka, dört gece, dört hikâye.
TR34 İstanbul · TR06 Ankara · TR35 İzmir · TR01 Adana
```
Order: 34 → 06 → 35 → 01 (same as the site).

---

## Videos

Same pattern for every video. Category: **Music**. Made for kids: **No**.
**Altered or synthetic content: Yes** (AI-generated visuals and voices; YouTube requires this disclosure).

| Plate | Title | Thumbnail |
|---|---|---|
| 34 | `KOD 00 — Yedi Tepe | 34 İSTANBUL (Şehir Şarkıları)` | `thumb-34-istanbul.png` |
| 06 | `KOD 00 — Ayaz ve Neon | 06 ANKARA (Şehir Şarkıları)` | `thumb-06-ankara.png` |
| 35 | `KOD 00 — Kordon'da Barut | 35 İZMİR (Şehir Şarkıları)` | `thumb-35-izmir.png` |
| 01 | `KOD 00 — Sıfır Bir Ateşi | 01 ADANA (Şehir Şarkıları)` | `thumb-01-adana.png` |

**Description template** (fill the city lines):

```
TR06 ANKARA — 'Ayaz ve Neon'
Şehir Şarkıları • Seri 01

Sıfırın altı ayaz, aşağıda neon, tepede gecekondu.

Verse 1: SIFIR
Verse 2: KOR
Nakarat & köprü: ÜSTAT

00:00 Giriş
00:38 Verse 1 — SIFIR
01:10 Nakarat — ÜSTAT
01:57 Verse 2 — KOR
02:28 Köprü
02:48 Son nakarat
03:07 Kapanış

▶ Şehir Şarkıları: [playlist link]
▶ KOD 00 evreni: https://kod-00.lovable.app

#KOD00 #TürkçeRap #ŞehirŞarkıları #Ankara
```

**Chapters per city** (paste under the description; the first must be 00:00):

| Ankara | İzmir | Adana |
|---|---|---|
| 00:00 Giriş | 00:00 Giriş | 00:00 Giriş |
| 00:38 Verse 1 — SIFIR | 00:41 Verse 1 — SIFIR | 00:30 Verse 1 — SIFIR |
| 01:10 Nakarat — ÜSTAT | 01:12 Nakarat — ÜSTAT | 01:01 Nakarat — ÜSTAT |
| 01:57 Verse 2 — KOR | 01:53 Verse 2 — KOR | 01:52 Verse 2 — KOR |
| 02:28 Köprü | 02:32 Köprü | 02:31 Köprü |
| 02:48 Son nakarat | 02:45 Son nakarat | 02:48 Son nakarat |
| 03:07 Kapanış | 03:05 Kapanış | 03:27 Kapanış |

**One-line hooks** for the second description line:
- İstanbul: `Yedi tepe karanlık, üç gölge uyumaz.`
- Ankara: `Sıfırın altı ayaz, aşağıda neon, tepede gecekondu.`
- İzmir: `İmbat bile barut kokuyor; Kordon'da üç gölge.`
- Adana: `Kırk beş derece, asfalt eriyor; Sıfır Bir'in içinden.`

**Subtitles:** upload `out/subtitles/<song>.tr.srt` (Ankara, İzmir, Adana; İstanbul has none yet) (Subtitles → Add language → Turkish → Upload file → With timing).

**End screen** (last 20 s): Subscribe element + "Playlist: Şehir Şarkıları" + "Best for viewer" video.

---

## Shorts

Files: `anime-clip-kit/out/shorts/<song>-short-<name>.mp4` (1080×1920). Two kinds per city:

| Kind | Length | What | Use |
|---|---|---|---|
| Hook, one per voice: `sifir`, `kor`, `ustat` | 15–20 s | Opens on the giant plate number, then the singer's close-up; big captions; loops back to the plate | Main Shorts, built to be rewatched |
| Long cut: `uzun-1/2/3` | 61–74 s | Verse + chorus | Later weeks, or for viewers who want more |

Every short opens on the city's plate number for 0.7 s ("is that my city?"), shows the featured character's name,
and ends with "▶ Klibin tamamı kanalda" (hooks also ask "Sıradaki şehir hangisi olsun?").

**Release week for one city** (staggered, so the shorts feed the long clip instead of competing with it):

| Day | What |
|---|---|
| Tuesday | Hook: ÜSTAT (the chorus) |
| Thursday | Long clip |
| Friday | Hook: SIFIR (verse 1) |
| Sunday | Hook: KOR (verse 2) |

On every short: **Related video** → the city's long clip (Details → Related video), category Music,
"Altered or synthetic content: Yes". Pin a comment: `Sıradaki şehir hangisi olsun? 06 · 35 · 01`.

### 34 İSTANBUL

| File | Title |
|---|---|
| `yedi-tepe-short-ustat.mp4` | `34 İSTANBUL: Üç gölge, yedi tepe | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-sifir.mp4` | `34 İSTANBUL: Gece üç Tarlabaşı | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-kor.mp4` | `34 İSTANBUL: Bak gözüme! | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-uzun-1/2/3.mp4` | `34 İSTANBUL — Yedi Tepe (1. / 2. / 3. bölüm) | KOD 00` |

Description (change the first line per short; keep the tags):

```
TR34 İSTANBUL — 'Yedi Tepe' • SIFIR · KOR · ÜSTAT
▶ Klibin tamamı: https://youtu.be/mhv8ksjtQ4U
Sıradaki şehir hangisi olsun?

#kod00 #türkçerap #anime #shorts #istanbul
```

### City colours (thumbnails, plates, headers)

| 34 İstanbul | 06 Ankara | 35 İzmir | 01 Adana |
|---|---|---|---|
| gold `#E4B750` | cyan `#22d3ee` | magenta `#F52AB6` | red `#EE0F1F` |

### Names

Public names are **SIFIR, KOR, ÜSTAT** everywhere (site, channel, videos, shorts). `beanie`, `bandana`, `fedora`
are only file names inside the kit. Emre is a separate character and not part of the crew.

---

## Never use
The Suno voice names, or any real artist's name, in titles, descriptions, tags or on screen.

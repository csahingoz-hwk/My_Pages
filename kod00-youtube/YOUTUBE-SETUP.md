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
The API accepts `status.containsSyntheticMedia: true` in `videos.update` and echoes it back, but `videos.list` does not
return it afterwards, so it cannot be confirmed from here: check one video in Studio (Details → Show more → Altered content).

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

Files: `kod00-youtube/shorts/<song>-short-<name>.mp4` holds the 12 hooks (1080×1920); the renderer writes to
`anime-clip-kit/out/shorts/` (not in git; the long cuts are only there). Two kinds per city:

| Kind | Length | What | Use |
|---|---|---|---|
| Hook, one per voice: `sifir`, `kor`, `ustat` | 15–20 s | Opens on the giant plate number, then the singer's close-up; big captions; loops back to the plate | Main Shorts, built to be rewatched |
| Long cut: `uzun-1/2/3` | 61–74 s | Verse + chorus | Later weeks, or for viewers who want more |

Every short opens on the city's plate number for 0.7 s ("is that my city?"), shows the featured character's name,
and ends with "▶ Klibin tamamı kanalda" (hooks also ask "Sıradaki şehir hangisi olsun?").

**Release order** (one upload at a time, at least 48 hours apart, never two on the same day; a city is
finished before the next one starts). All at **19:00 Turkey time (16:00 London)**.

| # | Date | Upload | File / video |
|---|---|---|---|
| 1 | Fri 4 Dec 2026 | 34 İSTANBUL Short: ÜSTAT (chorus) | `yedi-tepe-short-ustat.mp4` |
| 2 | Sun 6 Dec | **34 İSTANBUL clip** | https://youtu.be/mhv8ksjtQ4U |
| 3 | Tue 8 Dec | 34 İSTANBUL Short: SIFIR (verse 1) | `yedi-tepe-short-sifir.mp4` |
| 4 | Thu 10 Dec | 06 ANKARA Short: ÜSTAT | `ayaz-ve-neon-ankara-short-ustat.mp4` |
| 5 | Sat 12 Dec | **06 ANKARA clip** | https://youtu.be/A7doeaTNGAM |
| 6 | Mon 14 Dec | 06 ANKARA Short: SIFIR | `ayaz-ve-neon-ankara-short-sifir.mp4` |
| 7 | Wed 16 Dec | 35 İZMİR Short: ÜSTAT | `kordonda-barut-izmir-short-ustat.mp4` |
| 8 | Fri 18 Dec | **35 İZMİR clip** | https://youtu.be/aBF8fRZEZd0 |
| 9 | Sun 20 Dec | 35 İZMİR Short: SIFIR | `kordonda-barut-izmir-short-sifir.mp4` |
| 10 | Tue 22 Dec | 01 ADANA Short: ÜSTAT | `sifir-bir-atesi-adana-short-ustat.mp4` |
| 11 | Thu 24 Dec | **01 ADANA clip** | https://youtu.be/lFjDx-mgtcg |
| 12 | Sat 26 Dec | 01 ADANA Short: SIFIR | `sifir-bir-atesi-adana-short-sifir.mp4` |
| 13–16 | Mon 28 Dec, Wed 30 Dec, Fri 1 Jan, Sun 3 Jan | Second wave: KOR (verse 2) of 34, 06, 35, 01 | `<song>-short-kor.mp4` |

**On the Short that comes before its clip** (rows 1, 4, 7, 10):
- Description line 2: `▶ Klibin tamamı Pazar 19:00'da kanalda` (name the real day), not the link: the clip is still private.
- Pinned comment: `Tam sürüm 2 gün sonra burada 👇 Sıradaki şehir hangisi olsun?`
- When the clip is live: put its link in the description and the pinned comment, and set **Related video**
  (Details → Related video; only public videos can be picked).

**On every later Short:** Related video → the city's clip, description with the link (below).
Category Music, "Altered or synthetic content: Yes".

### 34 İSTANBUL

| File | Title |
|---|---|
| `yedi-tepe-short-ustat.mp4` | `34 İSTANBUL: Üç gölge, yedi tepe | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-sifir.mp4` | `34 İSTANBUL: Gece üç Tarlabaşı | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-kor.mp4` | `34 İSTANBUL: Bak gözüme! | KOD 00 — Yedi Tepe` |
| `yedi-tepe-short-uzun-1/2/3.mp4` | `34 İSTANBUL — Yedi Tepe (1. / 2. / 3. bölüm) | KOD 00` |

### 06 ANKARA

| File | Title |
|---|---|
| `ayaz-ve-neon-ankara-short-ustat.mp4` | `06 ANKARA: Bozkırın ayazında | KOD 00 — Ayaz ve Neon` |
| `ayaz-ve-neon-ankara-short-sifir.mp4` | `06 ANKARA: Sıfırın altı ayaz | KOD 00 — Ayaz ve Neon` |
| `ayaz-ve-neon-ankara-short-kor.mp4` | `06 ANKARA: Kalk ayağa! | KOD 00 — Ayaz ve Neon` |

### 35 İZMİR

| File | Title |
|---|---|
| `kordonda-barut-izmir-short-ustat.mp4` | `35 İZMİR: Kordon'un rüzgârında | KOD 00 — Kordon'da Barut` |
| `kordonda-barut-izmir-short-sifir.mp4` | `35 İZMİR: İmbat bile barut kokuyor | KOD 00 — Kordon'da Barut` |
| `kordonda-barut-izmir-short-kor.mp4` | `35 İZMİR: Selam durmam! | KOD 00 — Kordon'da Barut` |

### 01 ADANA

| File | Title |
|---|---|
| `sifir-bir-atesi-adana-short-ustat.mp4` | `01 ADANA: Çukurova sıcağı | KOD 00 — Sıfır Bir Ateşi` |
| `sifir-bir-atesi-adana-short-sifir.mp4` | `01 ADANA: Kırk beş derece, asfalt erir | KOD 00 — Sıfır Bir Ateşi` |
| `sifir-bir-atesi-adana-short-kor.mp4` | `01 ADANA: Vur masaya! | KOD 00 — Sıfır Bir Ateşi` |

**Description** (same shape for every Short; swap plate, city, song, link and the last tag):

```
TR34 İSTANBUL — 'Yedi Tepe' • SIFIR · KOR · ÜSTAT
▶ Klibin tamamı: https://youtu.be/mhv8ksjtQ4U
Sıradaki şehir hangisi olsun?

#kod00 #türkçerap #anime #shorts #istanbul
```

| City | Line 1 | Clip link | Last tag |
|---|---|---|---|
| 34 | `TR34 İSTANBUL — 'Yedi Tepe' • SIFIR · KOR · ÜSTAT` | https://youtu.be/mhv8ksjtQ4U | `#istanbul` |
| 06 | `TR06 ANKARA — 'Ayaz ve Neon' • SIFIR · KOR · ÜSTAT` | https://youtu.be/A7doeaTNGAM | `#ankara` |
| 35 | `TR35 İZMİR — 'Kordon'da Barut' • SIFIR · KOR · ÜSTAT` | https://youtu.be/aBF8fRZEZd0 | `#izmir` |
| 01 | `TR01 ADANA — 'Sıfır Bir Ateşi' • SIFIR · KOR · ÜSTAT` | https://youtu.be/lFjDx-mgtcg | `#adana` |

### City colours (thumbnails, plates, headers)

| 34 İstanbul | 06 Ankara | 35 İzmir | 01 Adana |
|---|---|---|---|
| gold `#E4B750` | cyan `#22d3ee` | magenta `#F52AB6` | red `#EE0F1F` |

### Names

Public names are **SIFIR, KOR, ÜSTAT** everywhere (site, channel, videos, shorts). `beanie`, `bandana`, `fedora`
are only file names inside the kit. Emre is a separate character and not part of the crew.

---

## Google tokens (YouTube and Drive)

Claude changes the channel and uploads to Drive through Google's APIs with OAuth **access tokens** from the channel
owner's own Google Cloud project. Each is saved as a network secret on the cloud environment; the session's proxy adds
it to requests to that host, so no script here holds or sends a key. Google did not grant YouTube and Drive in one
token here, so there are two, on two hosts, and neither replaces the other:

| Token | Saved for host | Scopes | Call |
|---|---|---|---|
| YouTube | `youtube.googleapis.com` | `https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/youtube.force-ssl` (choose the KOD 00 channel on the consent screen) | `https://youtube.googleapis.com/youtube/v3/...` |
| Drive | `www.googleapis.com` | `https://www.googleapis.com/auth/drive.file` | `https://www.googleapis.com/drive/v3/...` |

| | |
|---|---|
| Lifetime | 1 hour each. A 401 `invalid_token` means it has expired or the wrong value was saved; a 403 "insufficient scopes" means the token was made without that scope. |
| Value to save | The **Access token** (starts with `ya29.`), without quotes and without the word "Bearer". Not the authorization code (`4/0…`) and not the refresh token (`1//…`). |

**New token:** OAuth 2.0 Playground → gear → tick *Use your own OAuth credentials* → Step 1: paste the scopes into
*Input your own scopes* → *Authorize APIs* → Step 2: *Exchange authorization code for tokens* → copy the access
token into the secure form Claude opens (or the environment's settings → Network secrets). Later: *Refresh access
token* in Step 2 and save the new value. Scopes are granted on the consent screen when the token is made: adding a
scope to the project does not change a token that already exists.

**Shorts metadata:** upload the Shorts in Studio as Private with their file names unchanged, then

```bash
python3 kod00-youtube/shorts-meta.py --apply
```

sets title, description, tags, language and category from the tables above (without `--apply` it only lists them).
The chorus Short (`ustat`) says "Klibin tamamı 2 gün sonra kanalda" instead of the link, because it goes out before its clip.

**Drive upload** (files over the Drive connector's limit of about 7.5 MB per call):

```bash
kod00-youtube/drive-upload.sh --check <folderId>
```

```bash
kod00-youtube/drive-upload.sh <folderId> kod00-youtube/shorts/*.mp4
```

It uploads in 16 MB chunks, carries on after a dropped connection and skips files already in the folder.
With `drive.file` the app only sees folders it created itself: a folder made in the Drive website or by another app
answers 404. Then create one with `kod00-youtube/drive-upload.sh --mkdir <name>` and upload into that; the files go
to the Drive of the Google account that made the token.

When the work is done: remove the app at myaccount.google.com/permissions and delete both network secrets.

---

## Never use
The Suno voice names, or any real artist's name, in titles, descriptions, tags or on screen.

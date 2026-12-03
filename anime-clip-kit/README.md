# anime-clip-kit

Reusable 2.5D anime music-clip engine. One song file drives everything: beats, lyrics, shots.

| Layer | Tool | What it does |
|---|---|---|
| Timing | Suno analysis + lyric alignment | Beat map and line timings, typed into the song file |
| Stage | three.js via `@remotion/three` | Parallax plates, character cutouts, snow, haze, camera moves |
| Edit | Remotion | Shot sequencing on the beat, karaoke captions, titles, audio |
| Art | Gemini connector, Nano Banana 2.1 by default | Character sheets, cutouts, background plates, story stills |
| Polish | fal `minimax/h3-max/lip-sync/image-to-video` | Lip-synced close-ups (still + vocal segment, about $0.05/sec) dropped into chosen shots |

## Tool defaults

| Job | Default | Fallback |
|---|---|---|
| Images | Gemini connector (`gemini-nano-banana-2.1`; `gemini-3-pro-image` for complex hero scenes) | kie.ai, then fal.ai |
| Text to speech | Gemini connection | ElevenLabs |
| Lipsync close-ups | fal `minimax/h3-max/lip-sync/image-to-video` | kie.ai Kling AI Avatar |

The Gemini connector is text-only and outputs about 1376x768. Use a fallback when an image must follow a reference
(for example a character sheet) or needs 2K.

## Run

```bash
npm install
npm run studio                              # preview and scrub
npm run still -- yedi-tepe out/f.png --frame=1760
npm run render -- yedi-tepe out/clip.mp4    # full render (about 4 frames/sec on a 4-core box without GPU)
```

## The cast (shared across clips)

`src/characters.ts` holds each character's name, caption colour and **lock paragraph** - paste the lock
and `STYLE_LOCK` verbatim into every image prompt so the character never drifts.

`public/characters/<id>/`

| File | Use |
|---|---|
| `sheet.jpg` | Model sheet: turnaround, expressions, palette. Reference image for every new pose. |
| `cut_closed.png` / `cut_open.png` | Same pose, mouth closed / open. The engine swaps them for limited-animation lipsync. |
| `closeup.jpg` | 16:9 close-up, the start frame for AI lipsync clips. |

Current cast: `beanie`, `fedora`, `bandana` (named after their headwear; give them your own stage names in `src/characters.ts`).

## 3D models (December 2026)

Each cast member also has a rigged 3D model in `public/characters/<id>/3d/`. All three share the same
24-bone Meshy skeleton (`Hips`, `LeftUpLeg`, `RightArm`, ...), so clips can be swapped between them.

| File | Use |
|---|---|
| `apose.jpg` | Front + back A-pose drawing the model was built from (anime style, hands empty, no microphone). |
| `<id>-idle.glb` | Model + rig + idle loop (~4 s). |
| `<id>-rap.glb` | Same model with a rap gesture loop: beanie `Talk_Passionately`, bandana `Talk_with_Left_Hand_Raised`, fedora `Talk_with_Right_Hand_Open`. |
| `<id>-walk.glb` | Same model with `Casual_Walk` (~4.2 s loop). |
| `turntable.mp4` | 360° toon-shaded preview. |

`public/characters/3d-previews/` has the three side by side (`trio-rap.mp4`, `trio-walk.mp4`).

**How they were made:** Gemini (Nano Banana 2.1) drew the A-pose from `sheet.jpg`; Higgsfield
`meshy_v7_image_to_3d` built the model (30k triangles, PBR off, A-pose, rigging + idle: 47.5 credits);
Higgsfield `3d_rigging` added each extra clip (8 credits per clip). Find more clips with Higgsfield's
animation library (678 actions).

**Rendering (`tools/3d/`):** `toon.html` is a Three.js page with cel shading (3-step toon ramp) and black
outlines to match the clip's drawn look; `render.mjs` records it frame by frame to MP4 with headless Chromium
and ffmpeg:

```bash
(cd tools/3d && npm install)
SPREAD=7 node tools/3d/render.mjs tools/3d/toon.html out/fedora-walk.mp4 8 30 1280 720 /public/characters/fedora/3d/fedora-walk.glb
```

Run it from the kit folder: `render.mjs` serves that folder, and the model path starts with `/`.
Arguments: page, output, seconds, fps, width, height, model. The camera orbits once over the clip.

**Known fixes:**

| Character | Problem | Fix |
|---|---|---|
| beanie | Meshy painted a dark, hole-like patch on the nape | `tools/3d/fix_beanie_nape.py in.glb out.glb` repaints it (the committed beanie files are already fixed). Re-run it on any new beanie clip. |
| fedora | The long coat hid the legs, so the auto-rig put the hip joints too close: the walk looks knock-kneed | Render with `SPREAD=7` (opens both upper legs 7° outwards each frame). |
| bandana | `Hip_Hop_Dance` looked goofy, not like a rapper | Replaced by `Talk_with_Left_Hand_Raised`. |

## Make a clip for another song

1. **Add the audio**: `public/songs/<id>/song.mp3`. For accurate mouth sync also add `vocals.mp3` (isolated vocals).
2. **Build the mouth envelope**: `npm run envelope -- public/songs/<id>/vocals.mp3 24 src/songs/<id>.env.json`
   (no vocal stem? use `song.mp3` and add `band` as a 4th argument).
3. **Write `src/songs/<id>.ts`**: copy `yedi-tepe.ts`. Fill `beatAnchors` (two `[beatIndex, seconds]` pairs are enough for a
   steady tempo), `lines` (start, end, singer, text) and `shots`.
4. **Add plates**: `public/songs/<id>/bg/<name>.jpg`, 16:9, about 2560 px wide, no characters.
5. **Register it** in `src/songs/index.ts`.
6. **Polish (optional)**: give a shot a `video: 'name.mp4'`, run `npx tsx tools/lipsync-audio.mts <id>` to cut the matching vocal
   segments, generate each clip from the singer's `closeup.jpg` plus its segment, save it to
   `public/songs/<id>/clips/` and list the file name in `song.clips`. Unlisted shots fall back to the 2.5D stage.

## AI video shots (Ankara, December 2026)

`ayaz-ve-neon-ankara` uses AI video for every shot with characters in it; the 2.5D stage only plays the story stills.

1. **Start still:** Gemini (Nano Banana 2.1, 2K) composes the plate (`bg/<name>.jpg`) with the character sheets
   as references. Saved in `public/songs/<id>/stills/`.
2. **Trio shots:** Higgsfield `minimax_h3` animates a still (start_image), about 2 credits per second, 2560x1440.
   Compared on the same shot: H3 kept Turkish signs readable; Grok Lite (1 cr/s) and Hailuo 2.3 smeared signs;
   Wan 3.0 (1.5 cr/s) added street life; Seedance 2.5 (7 cr/s) was no better; MAGI-2 (2.5 cr/s, 1080p) moved
   most naturally but invented new signs and misspelled them, so it only suits shots without lettering.
3. **Singing close-ups:** fal `minimax/h3-max/lip-sync/image-to-video` with `stills/closeup_<id>.jpg` and the
   segment from `tools/lipsync-audio.mts` (needs `vocals.mp3`: Suno stems, mode `two`). Turn `enable_transcription`
   off for singing. About $0.05 per second at 768P.
4. List each file in `song.clips`; shots name it with `video:`.

The 3D models (`characters/<id>/3d/`) can also stand on the stage with `cast: [{id, model: 'walk' | 'rap' | 'idle'}]`
(`src/engine/Figure3D.tsx`), but next to the painted plates they read as 3D; the AI video route looked better.

## Vertical shorts

A song file can list excerpts for YouTube Shorts: `shorts: [{from, to}]` in seconds, on shot boundaries
(`npx tsx tools/shots.mts <id>` prints them). Each becomes a 1080x1920 composition `<id>-short-<n>`.

```bash
npx tsx tools/render-shorts.mts yedi-tepe        # all shorts of the song, to out/shorts/
node tools/stills.mjs yedi-tepe-short-1 out/shorts 30 500 1000   # check framing first
```

What changes in vertical: video shots are cropped to the centre (lipsync close-ups keep the face); painting-only
shots sweep sideways across the plate (tune with the shot's `portrait: {x, pan, dir}`, or once per plate with the
song's `portraits: {<bg>: {x, pan, dir}}`); the cast is pulled together;
captions wrap into short rows above the area the Shorts player covers; the header shows `TR <plate>`, city and title.

## Shot fields

| Field | Values |
|---|---|
| `at` | start in seconds; snapped to the nearest beat (set `snap: false` to keep it exact) |
| `bg` | plate name |
| `cast` | `[{id, x, scale, flip, shadow, enter}]` - `shadow` draws a silhouette, `enter` is `left`/`right`/`rise` |
| `singer` | whose mouth moves and who gets the glow; the others are dimmed |
| `cam` | `static` `push` `pull` `panL` `panR` `crane` `orbit` |
| `y` | painting-only shots: shift the framing up or down (about -0.6..0.6) |
| `grade` | `cold` `warm` `mono` `dawn` |
| `fx` | `flash` `lightning` `speedlines` |
| `energy` | 0..1, how hard the camera hits the beat |
| `tag` | character id for a name tag |
| `video` | polished clip that replaces the stage for this shot |
| `portrait` | vertical renders only: `{x, pan, dir}` of the sideways sweep across the plate |

`npx tsx tools/shots.mts <id>` prints the resolved shot table.

## Changing a finished clip without a full re-render

`npx tsx tools/patch-render.mts <id> out/clip.mp4 out/clip-v2.mp4 clips` re-renders only the shots that play a polished
clip and splices them into the existing render. Give frame ranges instead of `clips` (for example `0-249 5424-5673`)
to patch anything else.

## Lipsync notes (tested December 2026 on one 5-second rap shot)

| Route | Price/sec | Result |
|---|---|---|
| fal MiniMax H3 lip-sync (still + audio) | $0.05 | Chosen: lively mouth, closes in silence, body a little stiff |
| kie.ai Kling AI Avatar Standard / Pro | $0.05 / $0.10 | Very stable, smaller mouth movement |
| Higgsfield Wan 2.7 + Sync 3 | about $0.20 | Most expressive, 4x the price |
| Higgsfield Wan 2.7 alone | about $0.06 | Mouth keeps moving through silences |

`node tools/sync-check.mjs <clip.mp4> <vocal.mp3>` gives a rough check that the mouth follows the voice.

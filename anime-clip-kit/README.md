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

# wizard-agent

A rigged 3D wizard that acts out what a personal agent is doing: idle, listening, thinking,
speaking, casting and waving. The staff's orb changes colour and pulses with each state.

![preview](preview/agent-demo.mp4)

## Run it

```bash
npm install
npx serve .          # any static server works
# open http://localhost:3000/wizard.html
```

From the page's JavaScript (or the browser console):

```js
wizard.setState('listening');   // idle | listening | thinking | speaking | casting | waving
wizard.setVoiceLevel(0.7);      // 0..1, makes the orb pulse while speaking (feed it TTS loudness)
```

`listening` has no body clip of its own: it keeps the idle loop and only changes the orb.

| State | Body clip | Orb |
|---|---|---|
| idle | `Idle` (in `models/wizard.glb`) | soft blue |
| listening | idle | bright cyan |
| thinking | `Confused_Scratch` (scratches head) | purple, fast sparkles |
| speaking | `Talk_with_Hands_Open` | warm gold, pulses with voice level |
| casting | `mage_soell_cast` | orange flare, wide sparkles |
| waving | `Wave_One_Hand` | mint green |

## Files

| Path | What |
|---|---|
| `models/wizard.glb` | Model, 24-bone rig, idle clip (18.7 MB, 60k faces) |
| `models/clip-*.glb` | Animation-only files (0.1-0.3 MB). Three.js binds them to the model by bone name |
| `reference/` | The character sheet and the front / back / side crops the model was built from |
| `wizard.html` | The avatar page: lights, procedural staff, state machine, crossfades |
| `tools/render.mjs` | Records the page to MP4 (headless Chromium + ffmpeg) |
| `tools/strip_to_clip.py` | Turns a full rigged GLB into an animation-only clip file |

## How it was made (December 2026)

1. **Model:** Higgsfield `hunyuan3d_v3_image_to_3d` from four views (front, back, side, mirrored side), 60k faces, 15 credits.
2. **Rig + clips:** Higgsfield `3d_rigging` (Meshy) on that model, once per clip, 8 credits each.
3. **Staff:** drawn in code in `wizard.html` (twisted tube, glass orb, point light, sparkles). It is not
   parented to the hand bone, which would flip it when the wrist turns; it follows the **left** hand's
   position every frame and stays upright. The left hand is used because the wave and spell clips use the right.

To add a clip: run `3d_rigging` with another `animation_action_id` on the same model URL, then
`python3 tools/strip_to_clip.py full.glb models/clip-name.glb`, and add it to the `clips` / `states` URL parameters
(or the defaults in `wizard.html`).

## Record a video

```bash
QUERY="demo=1" node tools/render.mjs wizard.html out.mp4 17 24 1280 720 models/wizard.glb
```

The demo timeline walks through idle → listening → thinking → speaking → casting → waving over 17 seconds.

## Limits

- No facial rig: the mouth does not move. Speaking is shown with hand gestures and the orb.
- The fingers do not close around the staff; it sits at the hand.

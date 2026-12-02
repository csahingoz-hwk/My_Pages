# Emre

Turkish street-style character (white t-shirt, leather jacket, cargo trousers), with a rigged 3D model.

| Path | What |
|---|---|
| `models/emre.glb` | Model + 24-bone Meshy rig + idle loop (13 MB) |
| `models/emre-walk.glb` | Same model with `Casual_Walk` |
| `preview/emre-turntable.mp4`, `preview/emre-walk.mp4` | 360° previews |
| `reference/character-sheet-street.jpg` | Character sheet |
| `reference/character-C-street.jpg` | Chosen design |
| `reference/emre-apose-front-back.jpg` | A-pose drawing the model was built from |
| `reference/emre-istanbul-ara-sokak.jpg` | Scene: Emre in an Istanbul back street |

**How it was made (December 2026):** Gemini (Nano Banana 2.1) drew the A-pose; Higgsfield
`meshy_v7_image_to_3d` built and rigged the model; `3d_rigging` added the walk. The skeleton matches the
anime-clip-kit cast, so their clips (rap, walk) also play on Emre. Render with
`anime-clip-kit/tools/3d/render.mjs`.

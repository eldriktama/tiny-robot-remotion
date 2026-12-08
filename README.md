# Tiny Robot Discovers Earth — Remotion 2.5D Edition

A 10-second vertical animated short rendered with Remotion on GitHub Actions. It can be operated from Android Chrome; no local computer installation is required.

## Delivery

- 1080 × 1920 (9:16)
- 30 fps, 300 frames, 10 seconds
- MP4 / H.264
- Synthetic stereo soundtrack with frame-timed Foley cues
- No paid visual assets or paid AI generation required

## Visual approach (important)

This revision uses a **2.5D layered SVG puppet animation** inspired by the visual direction of style 30, “Cartoon 3D Pixar”. It is **not actual 3D rendering** and does not claim ray tracing, true physically based 3D geometry, subsurface scattering, or full cloth/hair simulation. Within the free Remotion workflow, it approximates depth through layered planes, gradients, rim highlights, soft shadows, parallax, articulated joints, and frame-by-frame acting.

The robot's identity is kept consistent by one reusable character rig. Its head, torso, arms, hands, legs, eyes, antenna and feet are animated as connected parts. The scene is not a still image with camera movement.

## Story beats

| Time | Frames | Shot/action |
|---|---:|---|
| 0.0–2.4s | 0–71 | Robot wakes in orbit; eyes blink, antenna lights, Earth grows in view. |
| 2.4–5.0s | 72–149 | Robot reaches for the landing control; clouds and cockpit light move in layered depth. |
| 5.0–7.5s | 150–224 | Robot lands; body absorbs the impact with a settle and dust burst, then begins walking. |
| 7.5–10.0s | 225–299 | Robot waves; butterfly flutters toward its hand; drifting pollen and meadow elements add secondary motion. |

## Motion-first checks

- Primary actions: awakening/look to Earth, reach, landing/weight settle, walk, wave.
- Secondary actions: eye blink, antenna sway, arm follow-through, leg counter-swing, grass movement, dust, pollen, butterfly wingbeats.
- VFX and Foley are tied to explicit master-timeline frame numbers in production/PIPELINE_NOTES.md.
- Character rig is reused across all shots to avoid design drift.

## Render from Android

1. Open [GitHub Actions](https://github.com/eldriktama/tiny-robot-remotion/actions/workflows/render.yml).
2. Tap **Run workflow**.
3. Open the completed run and download the **tiny-robot-earth-video** artifact.
4. Extract the ZIP and play tiny-robot-earth.mp4.

The workflow installs dependencies, generates the WAV soundtrack, runs TypeScript validation, renders the MP4 and uploads it as an artifact.

## Local commands (optional)

~~~bash
npm install
npm run typecheck
npm run render
~~~

## Limitations

This is a handcrafted vector/puppet 2.5D implementation. It cannot match the true 3D feature-film style described in the source skill, especially true volumetric geometry, ray-traced reflections, subsurface scattering, or physically simulated fabric/hair. The chosen compromise keeps the render free and browser-independent while materially improving character acting and scene motion.

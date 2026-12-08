# DIMENSI KECIL — Episode 01

Remotion project for the vertical animated pilot, **“Planet yang Tidak Ada di Peta.”**

## Master format
- 1080 × 1920 (9:16)
- 30 fps
- 3,580 frames / approximately 119.33 seconds
- H.264 MP4
- Recorded dialogue: `public/episode01-voice.wav`
- Generated original music and procedural SFX: `public/episode01-soundtrack.wav`

The recorded voice performance is the timing master. Do not shorten it to fit an earlier animatic.

## Current visual implementation
The project uses handcrafted layered SVG / 2.5D puppet animation in Remotion. The latest visual pass adds distinct cockpit and alien-surface staging, layered terrain, glowing flora, floating rock details, scan/approach atmosphere and additional TIKO acting poses. This is not full 3D rendering.

## Production files
- `src/DimensiKecilEpisode01.tsx` — episode composition, character rig, environment and scene animation.
- `src/Root.tsx` — Remotion composition registration.
- `production/EPISODE-01-DIRECTORS-CUT.md` — shot direction, acting, sound and quality gates.
- `production/DIMENSI-KECIL-SEASON-1.md` — serial identity and character bible.
- `production/PIPELINE_NOTES.md` — production pipeline notes.
- `scripts/generate_soundtrack.py` — original procedural score and SFX generation.

## Render from Android
1. Open [GitHub Actions](https://github.com/eldriktama/tiny-robot-remotion/actions/workflows/render.yml).
2. Tap **Run workflow** (or wait for the automatic run after a source update).
3. Open the latest run named **Render DIMENSI KECIL Episode 01**.
4. Wait until all steps finish successfully.
5. Download the `dimensi-kecil-episode-01` artifact and extract the MP4.

## Local commands
```bash
npm install
npm run typecheck
npm run render
```

## Approval status
A successful automated render confirms compilation and export only. It does not by itself certify story-to-visual sync, dialogue/subtitle accuracy, character acting, sound balance or final phone playback. Episode 01 is approved only after the full export passes the quality gates in the Director's Cut document.

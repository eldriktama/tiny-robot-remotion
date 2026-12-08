# Tiny Robot Discovers Earth

A 10-second vertical Remotion animation.

- 1080 × 1920 (9:16)
- 30 FPS, 300 frames
- Original SVG/React character and environments
- Animated camera, captions, and a generated electronic soundtrack

## Render from Android with GitHub Actions
1. Open this repository in Chrome.
2. Tap **Actions**.
3. Select **Render Tiny Robot video**.
4. Tap **Run workflow** and confirm.
5. Wait for the run to finish successfully.
6. Open the completed run, scroll to **Artifacts**, and download `tiny-robot-earth-video`.

The downloaded artifact contains the MP4. This workflow runs on GitHub's hosted computer, so you do not need a PC or a local Remotion installation.

## Run locally
```bash
npm install
python scripts/generate_soundtrack.py
npm run studio
npm run render
```

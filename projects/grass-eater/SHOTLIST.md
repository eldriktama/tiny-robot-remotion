# MOW-BOT 01 — Shot List & Audio Cue Sheet

Master: 1080 × 1920, 30 fps, 900 frames, 30 seconds.

| Time | Frames | Shot / camera language | Story action | VFX | Sound |
|---|---:|---|---|---|---|
| 00:00–00:05 | 0–149 | Wide establishing; gentle dolly-in, horizon held high | Establish untidy lawn and introduce the problem | Sun bloom, drifting motes, foreground grass parallax | Garden ambience, soft music pad, opening whoosh |
| 00:05–00:10 | 150–299 | Low hero angle; slow push toward robot | MOW-BOT enters and is introduced | Sensor glow, scan ring, scan line, subtle lens shade | Servo rise, sensor chirps |
| 00:10–00:17 | 300–509 | Medium close-up; controlled push and slight lateral drift | Robot detects and eats grass | Intake fragments, scan halo, restrained particles | Suction texture, crunchy grass transients |
| 00:17–00:23 | 510–689 | Tracking move; robot travels through the lawn | Auto-mow mode cuts a clean path | Mowing stripes, motion trail, cut-grass response | Motor spool-up and steady motor bed |
| 00:23–00:27 | 690–809 | High/wider reveal; settle into clean composition | Reveal the neat lawn and payoff | Clean lawn highlight, soft particles | Motor winds down, music resolves |
| 00:27–00:30 | 810–899 | Locked hero/end-card frame | Brand message and final hold | Controlled glow, minimal sparkle | Four-note end chime, ambience tail |

## Editorial rules
- Every transition must be motivated by the action or by a camera move; avoid arbitrary wipes.
- The hero robot remains inside the central 70% width and must not be obscured by copy.
- Headline, supporting line, and footer remain inside the platform safe area; no decorative frame is allowed to reduce text legibility.
- SFX transients should land on visible events, not merely on scene boundaries.
- The end card must remain visually quiet for the final 2.5 seconds.

## Implementation status
The current Remotion composition is layered SVG/2.5D, not a true polygonal 3D scene. The audio generator creates an original procedural stereo WAV at render time. The workflow checks for an audio stream and exports a contact sheet plus metadata. A future true-3D upgrade should use a dedicated 3D renderer and a geometry-based robot/environment asset, then composite the rendered passes in Remotion.

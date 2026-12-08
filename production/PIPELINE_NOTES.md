# Production Notes — Tiny Robot 2.5D

## 00 — Production Bible

- Project: Tiny Robot Discovers Earth
- Runtime: 10 seconds
- Canvas: 1080 × 1920, 9:16
- Container frame rate: 30 fps
- Total frames: 300 (master frame indices 0–299)
- Delivery: MP4 H.264, stereo WAV soundtrack muxed by Remotion
- Style target: style 30, Cartoon 3D Pixar, used as a visual reference only
- Implementation: 2.5D SVG puppet, layered multiplane backgrounds, gradients, simulated rim lighting and parallax. Not true 3D.

## 01 — Script / Beat Sheet

| Beat | Timecode | Action | Emotional intent |
|---|---|---|---|
| B01 | 00:00.00–00:02.40 | Robot wakes, blinks, antenna lights; notices Earth. | Wonder |
| B02 | 00:02.40–00:05.00 | Robot leans and reaches toward the landing control. | Curiosity / decision |
| B03 | 00:05.00–00:07.50 | Arrival, landing impact, body absorbs weight, robot starts walking. | Surprise / discovery |
| B04 | 00:07.50–00:10.00 | Robot waves; butterfly flutters near its raised hand. | Joy / connection |

## 02 — Character / Style Lock

One reusable Robot component is used across all four shots. Locked traits:
- Rounded pearl-silver head and torso with cool blue metallic shadow.
- Deep navy face display, cyan eyes and cyan chest core.
- Single short antenna with amber light.
- Warm amber articulated hands; matching jointed legs and feet.
- No outlines as a dominant visual style; form separation comes from layered gradients, rim highlights and soft shadows.

Style 30 source reference describes a feature-film 3D look with expressive anatomy, ray-traced PBR, subsurface scattering, micro-fabric/hair detail, filmic ACES color, and nuanced 24 fps acting. Those physical 3D properties cannot be truthfully reproduced by this free SVG/Remotion renderer. This project approximates the lighting, depth and acting language in 2.5D and retains the requested 30 fps export.

## 03 — Shot List / Camera

| Shot | Frames | Size / camera | Staging / transition |
|---|---:|---|---|
| SH01 | 0–71 | Medium-wide, slow push-in | Robot foreground-left; Earth background-right; cut on gaze |
| SH02 | 72–149 | Medium, gentle push-in | Robot centered; cloud and cockpit planes drift at different rates; cut on reach |
| SH03 | 150–224 | Medium-wide, low eye-level | Robot centered on meadow; impact dust at frame 168; match cut into walk |
| SH04 | 225–299 | Medium close-up, slow push-in | Robot foreground-center; butterfly approaches raised hand; hold final pose |

Vertical safe zone: keep important character features inside the central 80% width and 80% height. Captions stay high enough to avoid bottom platform controls.

## 04 — Motion / Acting Keyframes

| Frame | Event | Pose / primary action | Secondary motion |
|---:|---|---|---|
| 0 | robot_idle_start | Closed / low-energy wake pose | Antenna dim |
| 10 | power_on | Eyes open and gaze shifts toward Earth | Antenna glow |
| 42 | earth_reveal | Head and torso orient toward planet | Eye blink, body bob |
| 84 | reach_peak | Shoulder rotates; right arm reaches forward | Wrist lag, antenna sway |
| 112 | descent_whoosh | Body leans into approach | Clouds parallax, light pulse |
| 168 | landing_impact_peak | Knees flex, torso compresses, then settles | Dust burst, camera accent |
| 184 | hatch_open | Robot rises from landing crouch | Soft haze / particles |
| 211 | footstep_L | Left foot plants; center of mass shifts | Arm counter-swing, grass sway |
| 252 | butterfly_arrival | Robot raises hand and tracks butterfly | Butterfly wingbeats, antenna follow-through |
| 282 | wave_accent | Small wrist wave and joyful eye expression | Pollen drift, chime sparkle |
| 299 | final_settle | Hold readable final silhouette | Subtle breathing / antenna idle |

Anti-slideshow rule: each shot has articulated character movement, not just camera pan/zoom. The main pose changes are implemented through joint rotation, foot placement, eye shape/gaze, body lean, squash/settle and hand gestures. Secondary motion layers are independent.

## 05 — VFX / Lighting / Atmosphere

- SH01: star twinkle, planet halo, cool key light and cyan rim.
- SH02: warm atmospheric sky, drifting clouds on separate depth planes, control activation pulse.
- SH03: warm landing light, dust burst keyed to frame 168, meadow parallax and grass.
- SH04: pollen motes, butterfly wingbeats, soft sunrise glow and final sparkle.
- VFX timing is keyed to the same master frames as the motion events.

## 06 — Audio Cue Timeline

The soundtrack generator creates one 44.1 kHz stereo WAV with a light electronic/adventure score and synthetic Foley. No external sample library is required.

| Frame | Time | Cue |
|---:|---:|---|
| 10 | 0.333s | Power-on rising electronic chime |
| 84 | 2.800s | Landing-control click |
| 112 | 3.733s | Descent whoosh |
| 168 | 5.600s | Low landing impact |
| 184 | 6.133s | Hatch / air hiss |
| 211 | 7.033s | Footstep thud |
| 252 | 8.400s | Butterfly chime |
| 282 | 9.400s | Final sparkle chime |

Audio is synthesized at 44.1 kHz stereo and rendered at the exact 10-second runtime. The score is dipped briefly around major transient cues to improve Foley clarity. This is a procedural soundtrack, not a licensed commercial music track.

## 07 — QC / Delivery Gate

Automated checks in GitHub Actions:
- TypeScript compile check using npm run typecheck.
- Remotion render command completes successfully.
- MP4 artifact exists at out/tiny-robot-earth.mp4.
- Artifact upload fails the workflow if the MP4 is missing.

Manual review still required for:
- Character identity consistency and readable acting across all four shots.
- No accidental black frames, clipped captions or visual flicker.
- Audio cues landing on their intended events.
- Playback on Android before final approval.

QC status before the new render: **PENDING**. Do not mark PASS until GitHub Actions succeeds and the rendered MP4 has been reviewed.

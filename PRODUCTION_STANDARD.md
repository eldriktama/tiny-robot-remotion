# Motion Graphics Production Standard

This is the reusable quality gate for short-form narrative motion graphics (default master: 1080x1920, 30 fps, 30 seconds). A project is not "final" because it renders; it is final only after technical, editorial, visual, audio, and platform QA pass.

## 1. Brief and story
- Define one audience, one promise, one central visual metaphor, and one call-to-action.
- Build a beat sheet before animation: hook (0-3s), setup (3-8s), reveal (8-13s), demonstration (13-22s), payoff (22-27s), end card (27-30s).
- Each shot must communicate one primary idea. Avoid showing the same framing for more than 4-5 seconds unless the movement is intentional.

## 2. Cinematography plan
For every shot, document: shot size, camera height/angle, lens feel, movement, subject screen position, foreground/midground/background, and transition.
- Establishing wide: orient the viewer; use a slow push or lateral parallax.
- Hero low angle: camera near subject ground plane, subtle upward perspective, controlled push-in.
- Detail close-up: isolate the mechanism or expression; shallow depth cue via layered blur and lighting.
- Tracking shot: camera follows subject with deliberate lead room; avoid drifting subject placement.
- Overhead/top shot: reserve for spatial explanation or before/after payoff.
- End card: lock camera, simplify background, hold readable type.
Camera moves must ease in/out and have a clear motivation. Do not add random shake, roll, or zoom to simulate sophistication.

## 3. Depth and lighting
- Separate foreground, subject, midground, and background into independently animated layers.
- Use scale/translation parallax, perspective foreshortening, atmospheric contrast, contact shadows, cast shadows, highlights, rim light, and occlusion.
- Maintain a consistent key-light direction and shadow direction across all shots.
- Label 2D/2.5D work honestly. A true 3D deliverable requires geometry, camera projection, lighting, and render validation in a 3D renderer.

## 4. Typography and safe areas
- Keep essential copy inside the central 80% width and 80% height; target 8-10% side margins and 10% top/bottom breathing room.
- Use no more than one headline, one supporting line, and one micro-label at a time.
- Check longest copy at the smallest target screen; use responsive font sizing and explicit max width.
- Never rely on SVG textLength alone to rescue overflow. Use measured/wrapped text and validate every frame with OCR or frame inspection.
- End cards must hold long enough to read and must not compete with decorative UI.

## 5. Animation and VFX
- Use anticipation, action, follow-through, overshoot, and settling; vary timing by mass.
- Keep motion blur subtle and directional; add particles only when motivated by action.
- Use sensor glows, scan beams, grass fragments, dust, and transition whooshes with controlled intensity.
- Preserve silhouettes and text contrast; effects must never obscure the story.

## 6. Sound design
- Build a timeline with ambience, music bed, mechanical/foley SFX, UI cues, and transition accents.
- Sync transient sounds to visible contact/action frames; use distinct sonic signatures for recurring objects.
- Mix dialogue first if present, then SFX, then music; leave headroom and check on phone speakers and headphones.
- Include an audio stream in the final MP4 and verify it with ffprobe.

## 7. Technical and visual QA (mandatory)
- TypeScript/build validation must pass.
- Render the full master; verify exact duration, dimensions, frame rate, codec, and audio stream.
- Inspect contact sheets at regular intervals and inspect every cut/transition and the first/last frame.
- Check safe areas, clipping, flicker, layer pops, repeated frames, abrupt camera acceleration, and audio peaks.
- Watch the complete video at normal speed on a phone-sized viewport. A contact sheet is not a substitute for playback.
- Keep source, generated assets, render command, and QA notes versioned.

## 8. Definition of done
A release candidate passes only when all of the following are true:
- Narrative beats are clear without reading every label.
- Camera language is motivated and shot variety is deliberate.
- Depth cues are coherent and consistent.
- No text or critical action is clipped by the platform UI safe area.
- VFX support the action rather than distract.
- SFX/music are synchronized, balanced, and audible.
- MP4 metadata is correct and the file contains both video and audio streams.
- A human has watched the final render end-to-end and approved it.

## 9. Project handoff checklist
- Story brief and beat sheet
- Shot list / camera plan
- Character and environment style guide
- Source composition and assets
- Audio cue sheet
- Rendered MP4 and metadata report
- QA contact sheet and review notes
- Reusable production settings and version/commit ID

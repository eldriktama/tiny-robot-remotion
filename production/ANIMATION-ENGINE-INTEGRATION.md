# Animation engine integration

This branch prepares a modular browser-preview stack without changing Episode 01 composition or audio.

## Selected stack

| Responsibility | Selected tool | Role |
|---|---|---|
| Character rig authoring candidate | [Rigby2D](https://github.com/jaisurya-dev-art/rigby2d) | Leading candidate for PSD auto-rig, weighted meshes, IK, physics and lip-sync. Export/runtime compatibility still needs a TIKO fixture test. |
| Secondary rig/runtime evaluation | [OpenBone](https://github.com/UXCentury/open-bone) | MIT skeletal runtime/state-machine comparison; not loaded alongside another skeleton runtime. |
| Browser rigging evaluation | [Bone-2D](https://github.com/iamgatz/Bone-2D) | MIT browser authoring and Spine-compatible export; format/authoring reference. |
| 2D scene renderer | [PixiJS](https://github.com/pixijs/pixijs) | Single GPU-backed renderer for preview scenes, props and particles. |
| Motion/camera orchestration | [GSAP](https://github.com/greensock/GSAP) | One tween/timeline controller for preview camera and secondary motion. |
| Audio playback | [Howler.js](https://github.com/goldfire/howler.js) | Preview SFX and music playback. |
| Audio waveform/timing UI | [WaveSurfer.js](https://github.com/katspaugh/wavesurfer.js) | Voice waveform and cue inspection. |
| Final composition/render | [Remotion](https://github.com/remotion-dev/remotion) | Retained for deterministic vertical 30fps composition and cloud rendering. |
| Final audio/video processing | FFmpeg through Remotion pipeline | Avoid FFmpeg.wasm on Android; browser-side encoding is too heavy for this workflow. |

## Conflict-prevention rules

1. Only one skeletal runtime owns a character at playback time. Rigby2D is the leading authoring candidate; OpenBone and Bone-2D are alternatives until the same TIKO rig is exported and validated.
2. PixiJS owns interactive browser preview. Remotion owns final frame rendering. Do not mount a Pixi canvas inside the final render composition.
3. GSAP controls preview camera/tweens; Remotion frame-time animation remains deterministic in final renders. Shared shot data must pass through an adapter, never two clocks at once.
4. Howler handles preview audio; Remotion audio tracks remain the final render audio path.
5. WaveSurfer is an editor/timing view only; it does not alter the source voice recording.
6. MediaPipe, ONNX, CharAI and desktop-only packages remain optional research candidates, not loaded runtime dependencies. They add weight or have mismatched character assumptions.
7. No Episode 01 visuals, timings, dialogue, subtitles or audio are changed on this branch before approval.

## Integration status

- Added dependencies: PixiJS, GSAP, Howler.js, WaveSurfer.js.
- Added an isolated browser preview adapter at `src/engine/stage.ts`.
- Rigging candidates are shortlisted, but no TIKO skeleton has yet been converted or loaded. A canonical layered character asset and verified export fixture are required before claiming full rig integration.
- Next technical gate: install dependencies, run TypeScript checks, then validate a TIKO rig, camera, audio and waveform before touching the episode.
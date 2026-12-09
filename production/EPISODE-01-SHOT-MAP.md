# Episode 01 — Director's Cut Shot Map
Branch: episode01-directors-cut
Status: camera-framing pass in progress; visual preview required before approval.

The rebuild preserves the original voice recording and 119.34s runtime. This map documents the first camera pass added to `src/DimensiKecilEpisode01.tsx`. The current artwork remains handcrafted 2.5D SVG; this is not represented as full 3D animation.

| Timecode | Frames | Shot / framing | Story purpose |
|---|---:|---|---|
| 00:00–00:06 | 0–179 | Extreme wide, cockpit | Establish scale and lonely exploration |
| 00:06–00:12 | 180–359 | Map insert close-up | Direct attention to unknown signal |
| 00:12–00:18 | 360–539 | TIKO close-up | Introduce personality |
| 00:18–00:24 | 540–719 | Medium cockpit | Hold character and setting together |
| 00:24–00:30 | 720–899 | Planet insert | Reveal uncharted object |
| 00:30–00:36 | 900–1079 | TIKO reaction close-up | Land discovery/comedy beat |
| 00:36–00:42 | 1080–1259 | Wide / OTS-style scale | Show distance between ship and planet |
| 00:42–00:48 | 1260–1439 | Planet approach | Build visual emphasis on destination |
| 00:48–00:54 | 1440–1619 | TIKO medium close-up | Investigation and performance |
| 00:54–01:00 | 1620–1799 | Landscape wide | Re-establish alien environment |
| 01:00–01:06 | 1800–1979 | Scan detail | Motivate the search action |
| 01:06–01:12 | 1980–2159 | TIKO tension close-up | Build anticipation |
| 01:12–01:17 | 2160–2309 | Extreme eye close-up | Deliver the eye reveal |
| 01:17–01:23 | 2310–2489 | TIKO snap reaction | Comedy / shock reaction |
| 01:23–01:29 | 2490–2669 | Planet close-up | Give the planet a speaking presence |
| 01:29–01:35 | 2670–2849 | TIKO listening close-up | Read emotional change |
| 01:35–01:41 | 2850–3029 | TIKO comedy close-up | Let the punchline land |
| 01:41–01:47 | 3030–3209 | Wide two-subject scale | Re-establish scale and spatial relation |
| 01:47–01:53 | 3210–3389 | Cinematic pull-back | Transition into ending |
| 01:53–01:59.3 | 3390–3579 | End title hold | Leave readable series identity |

## Important limits and next quality gates
- The shot pass introduces distinct scale and focus changes, but a frame sheet must verify that the framing is legible and that no subject is accidentally cropped.
- The source WAV remains the timing master. Existing long caption blocks are not verified subtitles and must not be displayed as if synchronized.
- Before adding subtitles, run speech recognition/forced alignment on the exact WAV, then manually check the phrase boundaries against playback. Do not estimate word timings by dividing scene durations.
- The existing character rig is a limited SVG puppet. A later acting pass should add held key poses, anticipation, eye-line changes, arm gestures, recoil and settle; do not claim full 3D or phoneme-level lip sync.
- The next render is a review render, not an approved master. Run typecheck, render, extract a new contact sheet, and inspect the full audio/video before merging to main.

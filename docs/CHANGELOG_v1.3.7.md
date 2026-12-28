# LETTERVERSE v1.3.7 — Audio sequencing and viewport refinement

This update is intentionally limited to audio flow, screen responsiveness, and the end-of-game voice-over.

## Changes
- Voice recordings and spoken correct/try-again feedback now use a single sequential playback queue. A letter name, phoneme, instruction, welcome, or feedback recording waits for the currently playing voice to finish instead of interrupting it.
- Game 3 letter-name and letter-sound replay is explicitly sequenced; the fixed delay that could cause overlap has been removed.
- Every game completion screen now queues `assets/audio/feedback/game-complete.wav` after the result screen is rendered.
- Added responsive viewport-fit rules for shorter classroom displays, tablets, and narrow screens while retaining the existing visual design and game layouts.

## Preserved
- All game rules, question generation, matching behavior, scoring, wheel behavior, controls, and existing audio assets.

## Verification
- `npm test`: 23 tests passed.
- JavaScript syntax checks passed for the audio manager and all game modules.
- No full Electron launch or physical classroom-display test was performed in this environment.

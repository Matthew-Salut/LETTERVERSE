# Technical Documentation

## Stack
HTML, CSS, native JavaScript ES modules, Electron, Node.js, electron-builder, Node built-in test runner.

## Architecture
- `src/app.js`: page routing and application composition.
- `src/core/phonics-data.js`: canonical A–Z content.
- `src/core/audio-manager.js`: local audio playback and pending-asset reporting.
- `src/core/question-generator.js`: unique randomized sound/onset/missing-letter questions.
- `src/core/game-state.js`: shared session state.
- `src/core/scoring.js`: session summary; not individual assessment.
- `src/games/*.js`: independent mechanics for each activity.
- `electron/main.js`: secure desktop window.
- `electron/preload.js`: minimal bridge; no Node API exposure.

## Security
Context isolation is enabled, Node integration is disabled, sandboxing is enabled, and external navigation is denied inside the renderer. The preload exposes only a small static application identity object.

## Offline behavior
The renderer uses local assets and local JavaScript. No network service or remote API is required. A local music/voice asset must be installed for sound to play.

## Testing
Run `npm test`. These tests cover core data, question generation, and game-state logic. They do not replace manual GUI, audio, projector, offline, or installer testing.

## Known release gates
1. Record and install genuine audio.
2. Replace typographic picture placeholders with reviewed, licensed local illustrations.
3. Complete phonics review with the client's intended English accent.
4. Run full end-to-end tests on target Windows hardware.
5. Build and install the NSIS installer; verify assets and shortcuts.
6. Confirm final visual acceptance with the client.

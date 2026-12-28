# LETTERVERSE v1.3.8 — Exclusive Background Music Switching

## Focused correction
- Fixed background music switching so only one music track can own the music channel at a time.
- When entering a game, the currently playing main/menu track is stopped before the selected game track starts.
- Returning to the game menu stops the game-specific track before starting `background-music.wav`.
- Added a generation guard so delayed playback requests cannot restart an older track after a newer screen has requested music.
- Preserved all game logic, question generation, scoring, voice sequencing, sound effects, visual styling, and existing audio assets.

## Verification
- Automated test suite: 27 tests passed.
- JavaScript syntax check: passed.
- Confirmed all five expected music assets are present.

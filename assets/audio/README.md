# LETTERVERSE offline audio assets

This package now includes playable local audio files. The starter WAVs were generated offline with eSpeak and a small original synthesized instrumental loop so that the application has sound immediately after extraction.

## Included
- `letter-names/name-a.wav` through `name-z.wav`: spoken English letter names.
- `letter-sounds/sound-a.wav` through `sound-z.wav`: short synthesized phonics practice cues. These are learning approximations, not studio-isolated phoneme recordings; some consonant cues naturally include a short release vowel.
- `instructions/*.wav`: spoken welcome and game instructions.
- `feedback/*.wav`: spoken encouragement.
- `sound-effects/*.wav`: original simple synthesized interface sounds.
- `music/background-music.wav`: original gentle instrumental loop.

## Important for client handover
These are offline starter assets, not professional human voice recordings. Have the client/teacher approve the English accent and phonics values. For the final production release, replace the WAVs with clean, consistent human recordings while keeping the exact filenames. Game 2 intentionally loads only `letter-sounds/sound-{letter}.wav` for each question; it does not load letter-name or example-word recordings.

Game 2 uses `music/game-02-music.wav` as its dedicated background loop. The main `music/background-music.wav` resumes when returning to the game menu.

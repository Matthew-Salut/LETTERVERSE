# Audio Asset Guide

## Current audio folders and exact filename patterns

All audio is bundled locally and plays offline. The current WAVs are synthesized starter assets, not approved studio human recordings. See [VOICEOVER_ASSET_INDEX.md](VOICEOVER/VOICEOVER_ASSET_INDEX.md) for the complete filename-to-script reference.

| Audio purpose | Exact path / filename pattern | Count | What it contains |
|---|---|---:|---|
| Letter names | `assets/audio/letter-names/name-a.wav` through `name-z.wav` | 26 | One spoken English letter name per file. |
| Letter sounds | `assets/audio/letter-sounds/sound-a.wav` through `sound-z.wav` | 26 | A synthesized phonics cue for the primary phoneme listed in `docs/PHONICS_CONTENT.md`. Some consonants have a short release vowel. |
| Instructions | `assets/audio/instructions/welcome.wav`, `alphabet-introduction.wav`, `game-01-introduction.wav` through `game-04-introduction.wav` | 6 | Welcome, alphabet-page, and four game introductions. |
| Spoken feedback | `assets/audio/feedback/correct.wav`, `try-again.wav`, `excellent.wav`, `well-done.wav`, `game-complete.wav` | 5 | Short encouragement and completion messages. |
| Sound effects | `assets/audio/sound-effects/button-click.wav`, `bubble-pop.wav`, `correct-answer.wav`, `incorrect-answer.wav`, `wheel-spin.wav` | 5 | Nonverbal interface/game sounds. |
| Background music | `assets/audio/music/background-music.wav`, `game-02-music.wav` | 2 | Main instrumental loop and dedicated Game 2 loop. |

## How the games use audio

- **Game 1 — Pop the Correct Letter:** plays `game-01-introduction.wav`, then the matching `letter-sounds/sound-{letter}.wav` cue for each question.
- **Game 2 — Match the Initial Letter:** plays `game-02-introduction.wav` and switches to `game-02-music.wav`. Learners match ten initial letters on the left to ten corresponding pictures on the right. Each correct pair earns one star; incorrect attempts earn no star and leave both items available.
- **Game 3 — Spin the Letter Wheel:** plays `game-03-introduction.wav`; `sound-effects/wheel-spin.wav` is the nonverbal wheel sound. The letter-name and phoneme playback are separate.
- **Game 4 — Guess the Missing Letter:** plays `game-04-introduction.wav`; question audio uses the matching sound cue where the game requests it.
- **Alphabet learning:** uses `alphabet-introduction.wav`, `letter-names/name-{letter}.wav`, and `letter-sounds/sound-{letter}.wav` as separate actions.
- **Welcome:** `welcome.wav` is played when the learner enters the alphabet-learning page from the landing page.

## Replacing or recording audio

Keep every exact filename and folder path when replacing a WAV. Record letter names separately from phoneme cues. For phoneme recordings, use the primary sound mapping in `docs/PHONICS_CONTENT.md`, not the letter name and not an example word. The example word in the script index is a pronunciation/teaching reference only unless explicitly marked as spoken text.

## Final classroom release checks

Listen to all 26 letter names and 26 sound cues; verify the chosen English accent and phonics mapping with the teacher; test voice, music, and effects volume/mute controls; check that voice recordings do not overlap; and confirm every file plays offline on the target Windows laptop.

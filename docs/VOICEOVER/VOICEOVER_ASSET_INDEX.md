# LETTERVERSE Voice-over Asset Index

Use this index to find the script for a specific audio file. **The filename is the exact asset name used by the application.** Detailed A–Z mappings are in `ALPHABET_VO.md`; welcome and alphabet-page introductions are listed verbatim in `WELCOME_AND_ALPHABET_VO.md`; game introductions are in the matching `GAME_0x` file; feedback is in `FEEDBACK_VO.md`.

## Folder map

| Folder | Filename pattern | Script reference |
|---|---|---|
| `assets/audio/letter-names/` | `name-a.wav` … `name-z.wav` | `ALPHABET_VO.md` — spoken letter name for each file. |
| `assets/audio/letter-sounds/` | `sound-a.wav` … `sound-z.wav` | `ALPHABET_VO.md` — phoneme cue for each file. |
| `assets/audio/instructions/` | `welcome.wav`, `alphabet-introduction.wav`, `game-01-introduction.wav` … `game-04-introduction.wav` | `WELCOME_AND_ALPHABET_VO.md`, `FEEDBACK_VO.md`, and `GAME_01` … `GAME_04` docs. Game 2 now documents the initial-letter matching activity. |
| `assets/audio/feedback/` | `correct.wav`, `try-again.wav`, `excellent.wav`, `well-done.wav`, `game-complete.wav` | `FEEDBACK_VO.md`. |
| `assets/audio/sound-effects/` | `button-click.wav`, `bubble-pop.wav`, `correct-answer.wav`, `incorrect-answer.wav`, `wheel-spin.wav` | Nonverbal effects; no VO script. |
| `assets/audio/music/` | `background-music.wav`, `game-02-music.wav` | Main loop and dedicated Game 2 loop; no VO script. |

## Important distinction

The A–Z sound WAVs are phoneme practice cues, not spoken sentences. The example word in the A–Z register is a teacher/recordist reference and is not intended to be spoken in the sound file. The included files are synthesized starter audio; the script tables document the intended content and filename mapping, not an independent acoustic transcription of every waveform. Listen to each file and approve it before classroom release.

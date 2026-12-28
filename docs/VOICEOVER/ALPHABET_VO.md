# Alphabet, Letter-Name, and Letter-Sound Voice-over Register

This register maps every A–Z audio asset to its intended content. The letter-name WAVs speak the conventional letter name. The sound WAVs are phonics cues; the example word is a teaching reference and is **not** part of the sound recording. The included WAVs are synthesized starter assets, so listen to each file before treating its sound as an approved final recording.

## A–Z letter names and phoneme cues

| Letter | Letter-name filename | Letter-name content | Letter-sound filename | Intended phoneme | Example reference (not spoken in sound file) |
|---|---|---|---|---|---|
| A | `name-a.wav` | ay (A) | `sound-a.wav` | /æ/ | apple |
| B | `name-b.wav` | bee (B) | `sound-b.wav` | /b/ | ball |
| C | `name-c.wav` | see (C) | `sound-c.wav` | /k/ | cat |
| D | `name-d.wav` | dee (D) | `sound-d.wav` | /d/ | dog |
| E | `name-e.wav` | ee (E) | `sound-e.wav` | /ɛ/ | egg |
| F | `name-f.wav` | ef (F) | `sound-f.wav` | /f/ | fish |
| G | `name-g.wav` | jee (G) | `sound-g.wav` | /g/ | goat |
| H | `name-h.wav` | aych (H) | `sound-h.wav` | /h/ | hat |
| I | `name-i.wav` | eye (I) | `sound-i.wav` | /ɪ/ | igloo |
| J | `name-j.wav` | jay (J) | `sound-j.wav` | /dʒ/ | jam |
| K | `name-k.wav` | kay (K) | `sound-k.wav` | /k/ | kite |
| L | `name-l.wav` | el (L) | `sound-l.wav` | /l/ | lion |
| M | `name-m.wav` | em (M) | `sound-m.wav` | /m/ | moon |
| N | `name-n.wav` | en (N) | `sound-n.wav` | /n/ | nest |
| O | `name-o.wav` | oh (O) | `sound-o.wav` | /ɒ/ | octopus |
| P | `name-p.wav` | pee (P) | `sound-p.wav` | /p/ | pig |
| Q | `name-q.wav` | cue (Q) | `sound-q.wav` | /kw/ | queen |
| R | `name-r.wav` | ar (R) | `sound-r.wav` | /r/ | rabbit |
| S | `name-s.wav` | ess (S) | `sound-s.wav` | /s/ | sun |
| T | `name-t.wav` | tee (T) | `sound-t.wav` | /t/ | turtle |
| U | `name-u.wav` | you (U) | `sound-u.wav` | /ʌ/ | umbrella |
| V | `name-v.wav` | vee (V) | `sound-v.wav` | /v/ | van |
| W | `name-w.wav` | double-you (W) | `sound-w.wav` | /w/ | web |
| X | `name-x.wav` | ex (X) | `sound-x.wav` | /ks/ | fox |
| Y | `name-y.wav` | why (Y) | `sound-y.wav` | /j/ | yo-yo |
| Z | `name-z.wav` | zee (Z) | `sound-z.wav` | /z/ | zebra |

Both filename patterns are under `assets/audio/letter-names/` and `assets/audio/letter-sounds/` respectively. Each file contains one item only; do not combine a letter name and phoneme in the same recording.

## Recording guidance

- **Letter-name files:** speak only the letter name, clearly and naturally. For example, `name-a.wav` says the letter name “A” (the letter name is also represented by “ay” in the content data).
- **Letter-sound files:** give only the intended phoneme cue shown in the table. Do not say the letter name or example word. Avoid adding an extra vowel after stop consonants where possible.
- The IPA symbols and example words follow `docs/PHONICS_CONTENT.md`. English sounds vary by accent; have the teacher approve the selected accent and mapping, especially O, R, and Z.
- X is retained for alphabet exploration and sound-to-letter rounds; `/ks/` is not a reliable beginning sound for the picture-onset activities.

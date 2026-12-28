# LETTERVERSE v1.3.0 — Game 2 matching-game update

## Changed
- Replaced Game 2's phoneme-symbol multiple-choice activity with **Match the Initial Letter**.
- Displays ten unique beginning letters on the left and their ten corresponding picture cards on the right. Both sides are independently shuffled.
- Correct matches earn one star and show an animated green connecting arrow before the matched pair is removed.
- Incorrect matches earn no star, do not remove either item, and briefly reveal the picture's correct initial letter in red.
- The activity finishes only after all ten pairs are correctly matched.
- Added the exact Game 2 spoken instruction script and a dedicated offline music loop. The main background loop resumes when leaving Game 2.
- Updated the menu title, teacher guide, audio guide, voice-over index, testing checklist, and project version.

## Preserved
- Landing page, alphabet-learning page, Games 1, 3, and 4, wheel implementation, shared navigation, teacher settings, existing A–Z phonics data, audio folders, and Electron packaging configuration.

## Verification
- Automated tests: 21 passed, 0 failed.
- JavaScript syntax checks: passed for the changed runtime modules.
- Game 2 instruction and music files: valid PCM WAV files.
- Browser interaction, classroom hardware, offline classroom acceptance, and Windows installer build were not performed in this environment.
- The Game 2 instruction WAV is an offline synthesized starter recording; replace it with a client-approved human recording before final handover.

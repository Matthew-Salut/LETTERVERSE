# Testing Checklist

## Automated
- [ ] Run `npm test`.
- [ ] All 26 letters are present.
- [ ] Question generators produce 10 unique targets per round.
- [ ] Distractors exclude the target and do not duplicate.
- [ ] Onset rounds exclude X.
- [ ] Correct and incorrect answer state transitions work.
- [ ] Skip and completion counters work.

## Manual gameplay
- [ ] Game 1 bubble selection and feedback.
- [ ] Game 2 shows ten shuffled letters on the left and ten shuffled pictures on the right.
- [ ] Game 2 awards one star per correct pair and draws the connecting arrow.
- [ ] Game 2 wrong matches award no star, keep both items, and reveal the correct letter in red.
- [ ] Game 2 finishes only after all ten pairs are matched.
- [ ] Game 3 wheel animation, letter-name playback, phoneme playback, one correct picture.
- [ ] Game 4 picture, incomplete word, and answer choices.
- [ ] Wrong answer advances without freezing.
- [ ] Pause/resume, repeat, skip, and return controls.
- [ ] No double-answer race conditions.

## Audio
- [ ] Every required audio file exists and plays.
- [ ] Letter names and phonemes are separate.
- [ ] Game 2 plays `game-02-introduction.wav` and its dedicated `game-02-music.wav` loop.
- [ ] Voice playback does not overlap unexpectedly.
- [ ] Music loops and volume/mute controls work.
- [ ] Navigation stops previous voice playback.

## Display and deployment
- [ ] Laptop display.
- [ ] Classroom TV/projector display.
- [ ] Keyboard and mouse interaction.
- [ ] Offline launch.
- [ ] Build Windows installer.
- [ ] Install on a clean Windows machine.
- [ ] Confirm all assets are packaged.
- [ ] Verify uninstaller and shortcuts.

Do not mark a check as passed until it has been executed and observed.

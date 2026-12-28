import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const audioSource = await readFile(new URL("../src/core/audio-manager.js", import.meta.url), "utf8");
const gameFiles = [
  "../src/games/pop-the-correct-letter.js",
  "../src/games/listen-and-choose.js",
  "../src/games/spin-the-letter-wheel.js",
  "../src/games/guess-the-missing-letter.js"
];

test("voice playback is queued instead of interrupting the current voice", () => {
  assert.ok(audioSource.includes("this.voiceQueue = []"));
  assert.ok(audioSource.includes("this.voiceQueue.push"));
  assert.ok(audioSource.includes("#drainVoiceQueue"));
  assert.match(audioSource, /playFeedback\(id\)[\s\S]*?return this\.playVoice/);
  const playVoice = audioSource.slice(audioSource.indexOf("playVoice(path)"), audioSource.indexOf("async #drainVoiceQueue"));
  assert.ok(!playVoice.includes("this.stopVoice()"));
});

test("all four completion screens play the completion voice", async () => {
  for (const file of gameFiles) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    assert.ok(source.includes("playCompletionVoice"), `${file} should play completion feedback`);
  }
  assert.ok(audioSource.includes("assets/audio/feedback/game-complete.wav"));
});

test("responsive viewport rules are present", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes("@media (max-height:760px)"));
  assert.ok(css.includes("@media (max-width:760px)"));
  assert.ok(css.includes(".teacher-controls, .game-actions, .footer { flex-wrap:wrap; }"));
});

test("background music switches exclusively between the main menu and each game track", () => {
  assert.ok(audioSource.includes("this.musicGeneration = 0"));
  assert.match(audioSource, /this\.activeMusicTrack === requestedTrack/);
  assert.match(audioSource, /this\.stopMusic\(false\)/);
  assert.match(audioSource, /stopMusic\(invalidate = true\)/);
  assert.match(audioSource, /if \(generation !== this\.musicGeneration \|\| this\.music !== audio\)/);
});

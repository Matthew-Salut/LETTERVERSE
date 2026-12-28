import test from "node:test";
import assert from "node:assert/strict";
import { PHONICS, getLetter, getOnsetLetters } from "../src/core/phonics-data.js";

test("phonics dataset contains all 26 alphabet letters in order", () => {
  assert.equal(PHONICS.length, 26);
  assert.equal(PHONICS.map(x => x.upper).join(""), "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
});
test("each letter has separate name and sound asset paths", () => {
  for (const x of PHONICS) {
    assert.match(x.nameAudio, /letter-names\/name-[a-z]\.wav$/);
    assert.match(x.soundAudio, /letter-sounds\/sound-[a-z]\.wav$/);
    assert.notEqual(x.nameAudio, x.soundAudio);
  }
});
test("X is excluded from initial-sound picture set", () => {
  assert.equal(getOnsetLetters().some(x => x.upper === "X"), false);
});
test("letter lookup is case-insensitive", () => {
  assert.equal(getLetter("m").upper, "M");
  assert.equal(getLetter("not-a-letter"), null);
});

import test from "node:test";
import assert from "node:assert/strict";
import { createSoundQuestions, createOnsetQuestions, createMissingLetterQuestions, createMatchingQuestions } from "../src/core/question-generator.js";

test("sound questions contain ten unique targets and four distinct choices", () => {
  const qs = createSoundQuestions(10, () => 0.37);
  assert.equal(qs.length, 10);
  assert.equal(new Set(qs.map(q => q.target.upper)).size, 10);
  for (const q of qs) {
    assert.equal(q.choices.length, 4);
    assert.equal(q.choices.filter(x => x.upper === q.target.upper).length, 1);
    assert.equal(new Set(q.choices.map(x => x.upper)).size, 4);
  }
});
test("onset questions have one correct picture and no X target", () => {
  const qs = createOnsetQuestions(10, () => 0.21);
  assert.equal(qs.length, 10);
  for (const q of qs) {
    assert.notEqual(q.target.upper, "X");
    assert.equal(q.pictures.filter(p => p.correct).length, 1);
  }
});
test("missing-letter questions provide a valid initial blank and three choices", () => {
  const qs = createMissingLetterQuestions(10, () => 0.61);
  for (const q of qs) {
    assert.ok(q.incompleteWord.startsWith("_"));
    assert.equal(q.choices.length, 3);
    assert.equal(q.choices.filter(x => x.upper === q.target.upper).length, 1);
  }
});

test("picture-sound questions have four unique picture choices and unique targets", async () => {
  const { createPictureSoundQuestions } = await import("../src/core/question-generator.js");
  const qs = createPictureSoundQuestions(10, () => 0.37);
  assert.equal(qs.length, 10);
  assert.equal(new Set(qs.map(q => q.target.upper)).size, 10);
  for (const q of qs) {
    assert.equal(q.pictures.length, 4);
    assert.equal(q.pictures.filter(p => p.correct).length, 1);
    assert.equal(new Set(q.pictures.map(p => p.word.toLowerCase())).size, 4);
  }
});


test("Sound-question helper still produces unique phoneme-symbol choices", () => {
  const qs = createSoundQuestions(10, () => 0.37);
  for (const q of qs) {
    const symbols = q.choices.map(choice => choice.phoneme);
    assert.equal(symbols.length, 4);
    assert.equal(new Set(symbols).size, 4);
  }
});

test("Game 2 generator creates five unique one-to-one letter-picture pairs", () => {
  const questions = createMatchingQuestions(5);
  assert.equal(questions.pairs.length, 5);
  assert.equal(questions.letters.length, 5);
  assert.equal(questions.pictures.length, 5);
  assert.equal(new Set(questions.letters.map(item => item.upper)).size, 5);
  assert.equal(new Set(questions.pictures.map(item => item.letter)).size, 5);
  for (const pair of questions.pairs) {
    assert.equal(pair.picture.letter, pair.target.upper);
    assert.equal(pair.picture.word, pair.target.example);
  }
});

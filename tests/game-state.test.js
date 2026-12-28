import test from "node:test";
import assert from "node:assert/strict";
import { createSession, recordAnswer, advance, skipQuestion } from "../src/core/game-state.js";

test("correct answer scores once and locks the question", () => {
  const s = createSession("test", [{}, {}]);
  assert.equal(recordAnswer(s, true), true);
  assert.equal(recordAnswer(s, true), false);
  assert.equal(s.score, 1);
  assert.equal(s.correctFirstTry, 1);
});
test("wrong answer can advance without adding score", () => {
  const s = createSession("test", [{}, {}]);
  recordAnswer(s, false);
  assert.equal(s.score, 0);
  assert.equal(advance(s), true);
  assert.equal(s.index, 1);
});
test("skip increments skipped and answered counters", () => {
  const s = createSession("test", [{}, {}]);
  assert.equal(skipQuestion(s), true);
  assert.equal(s.skipped, 1);
  assert.equal(s.answered, 1);
});

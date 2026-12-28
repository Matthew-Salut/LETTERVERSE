import { pictureArt } from "../core/picture-art.js";
import { createMissingLetterQuestions } from "../core/question-generator.js";
import { createSession, recordAnswer, advance, skipQuestion } from "../core/game-state.js";
import { summarizeSession } from "../core/scoring.js";
import { gameHeader, letterButton, finishMarkup, playGameIntroduction } from "./game-helpers.js";
import { showFeedback } from "../core/feedback.js";

export function startMissingGame(ctx) {
  const questions = createMissingLetterQuestions(10);
  const session = createSession("missing", questions);
  let paused = false, introductionStarted = false;

  function render() {
    if (session.index >= 10) return finish();
    const q = questions[session.index];
    ctx.root.innerHTML = `${gameHeader("Guess the Missing Letter", "Look at the picture. What letter does the word need at the beginning?", session.index, 10)}
      <div class="missing-card"><div class="picture-placeholder big-picture picture-emoji">${pictureArt(q.target.example)}</div>
        <div class="word-prompt"><span class="muted-label">WHAT IS THIS?</span><strong>${q.incompleteWord}</strong><p>Say the picture name. Listen for its first sound.</p>
        <button class="secondary-button" data-action="repeat">♫ Hear first sound</button></div></div>
      <div class="missing-choices">${q.choices.map(x => letterButton(x, "missing-choice")).join("")}</div>
      <div class="feedback-slot" id="game-feedback" aria-live="polite"></div>${ctx.controls()}`;
    ctx.bindControls({ repeat: () => ctx.audio.playPhoneme(q.target.lower), pause: togglePause, skip, exit: ctx.exit });
    const choices = [...ctx.root.querySelectorAll("[data-letter]")];
    choices.forEach(b => b.addEventListener("click", () => answer(b.dataset.letter)));
    if (!introductionStarted) {
      introductionStarted = true;
      choices.forEach(b => b.disabled = true);
      const repeat = ctx.root.querySelector('[data-action="repeat"]');
      if (repeat) repeat.disabled = true;
      playGameIntroduction(ctx, "game-04-introduction", () => {
        if (paused || session.index !== 0) return;
        choices.forEach(b => b.disabled = false);
        if (repeat) repeat.disabled = false;
        ctx.audio.playPhoneme(q.target.lower);
      });
    } else {
      ctx.audio.playPhoneme(q.target.lower);
    }
  }
  function answer(letter) {
    if (session.locked || paused) return;
    const q = questions[session.index], ok = letter === q.target.upper;
    recordAnswer(session, ok);
    ctx.audio.playFeedback(ok ? "correct" : "try-again");
    ctx.root.querySelectorAll("[data-letter]").forEach(b => {
      b.disabled = true;
      if (b.dataset.letter === q.target.upper) b.classList.add("is-correct");
      else if (b.dataset.letter === letter) b.classList.add("is-wrong");
    });
    showFeedback(ctx.root.querySelector("#game-feedback"), ok ? "You found the first letter!" : "Good try! The picture gives us a clue.", ok ? "success" : "encourage");
    ctx.onAnswer(ok); setTimeout(next, 1100);
  }
  function skip() { if (!session.locked) { skipQuestion(session); ctx.onSkip(); next(); } }
  function next() { if (advance(session)) render(); else finish(); }
  function togglePause() {
    paused = !paused;
    ctx.root.querySelectorAll("[data-letter]").forEach(b => b.disabled = paused || session.locked);
    const repeat = ctx.root.querySelector('[data-action="repeat"]');
    if (repeat) repeat.disabled = paused;
    if (!paused && introductionStarted && !session.locked) ctx.audio.playPhoneme(questions[session.index].target.lower);
    const btn = ctx.root.querySelector('[data-action="pause"]');
    if (btn) btn.textContent = paused ? "▶ Resume" : "Ⅱ Pause";
  }
  function finish() { ctx.root.innerHTML = finishMarkup(summarizeSession(session)); ctx.audio.playCompletionVoice?.(); ctx.bindFinish(() => startMissingGame(ctx)); }
  render();
}

import { createSoundQuestions } from "../core/question-generator.js";
import { createSession, recordAnswer, advance, skipQuestion } from "../core/game-state.js";
import { summarizeSession } from "../core/scoring.js";
import { gameHeader, letterButton, finishMarkup, playGameIntroduction } from "./game-helpers.js";
import { showFeedback } from "../core/feedback.js";

export function startPopGame(ctx) {
  const questions = createSoundQuestions(10);
  const session = createSession("pop", questions);
  let paused = false, introductionStarted = false;

  function render() {
    if (session.index >= 10) return finish();
    const q = questions[session.index];
    ctx.root.innerHTML = `${gameHeader("Pop the Correct Letter", "Listen to the sound, then pop the matching letter bubble.", session.index, 10)}
      <div class="sound-panel"><span class="sound-orb">♫</span><div><small>LISTEN TO THE SOUND</small><strong>Tap replay if you want to hear it again</strong></div><button class="sound-button" data-action="repeat">▶ Play sound</button></div>
      <div class="bubble-stage">${q.choices.map(x => letterButton(x, "bubble-choice")).join("")}</div>
      <div class="feedback-slot" id="game-feedback" aria-live="polite"></div>${ctx.controls()}`;
    ctx.bindControls({ repeat: () => ctx.audio.playPhoneme(q.target.lower), pause: togglePause,
      skip: skip, exit: ctx.exit });
    const choices = [...ctx.root.querySelectorAll("[data-letter]")];
    choices.forEach(b => b.addEventListener("click", () => answer(b.dataset.letter)));
    if (!introductionStarted) {
      introductionStarted = true;
      choices.forEach(b => b.disabled = true);
      const repeat = ctx.root.querySelector('[data-action="repeat"]');
      if (repeat) repeat.disabled = true;
      playGameIntroduction(ctx, "game-01-introduction", () => {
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
    const ok = letter === questions[session.index].target.upper;
    recordAnswer(session, ok);
    if (ok) ctx.audio.playSoundEffect("bubble-pop");
    ctx.audio.playFeedback(ok ? "correct" : "try-again");
    ctx.root.querySelectorAll("[data-letter]").forEach(b => {
      b.disabled = true;
      if (b.dataset.letter === questions[session.index].target.upper) b.classList.add("is-correct");
      else if (b.dataset.letter === letter) b.classList.add("is-wrong");
    });
    showFeedback(ctx.root.querySelector("#game-feedback"), ok ? "Pop! That's the correct letter!" : "Good try! Let's learn the sound together.", ok ? "success" : "encourage");
    ctx.onAnswer(ok);
    setTimeout(next, 1100);
  }
  function skip() {
    if (session.locked) return;
    skipQuestion(session); ctx.onSkip(); next();
  }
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
  function finish() { ctx.root.innerHTML = finishMarkup(summarizeSession(session)); ctx.audio.playCompletionVoice?.(); ctx.bindFinish(() => startPopGame(ctx)); }
  render();
}

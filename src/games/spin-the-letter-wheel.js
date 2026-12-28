import { pictureArt } from "../core/picture-art.js";
import { createOnsetQuestions } from "../core/question-generator.js";
import { createSession, recordAnswer, advance, skipQuestion } from "../core/game-state.js";
import { summarizeSession } from "../core/scoring.js";
import { gameHeader, finishMarkup, playGameIntroduction } from "./game-helpers.js";
import { showFeedback } from "../core/feedback.js";

export function startWheelGame(ctx) {
  const questions = createOnsetQuestions(10);
  const session = createSession("wheel", questions);
  let paused = false, current = null, introductionStarted = false;

  function render() {
    if (session.index >= 10) return finish();
    current = questions[session.index];
    ctx.root.innerHTML = `${gameHeader("Spin the Letter Wheel", "Spin to discover a letter, say its name and sound, then find its picture.", session.index, 10)}
      <div class="wheel-layout">
        <div class="wheel-column"><div class="wheel-stage" aria-label="Alphabet roulette with all 26 letters">
          <div class="wheel-pointer" aria-hidden="true"></div>
          <div class="wheel" id="letter-wheel" role="img" aria-label="Alphabet carnival wheel with 26 colorful letter segments"><svg class="wheel-svg" viewBox="0 0 400 400" aria-hidden="true">${(() => {
            const colors = ["#f4513d", "#ffad16", "#f8d934", "#8bd34c", "#19b9a5", "#28a9e8", "#5367dc", "#8a4bd5", "#d83cae", "#f05a91", "#ff8738", "#f4c542", "#64c66c"];
            const cx = 200, cy = 200, radius = 190, labelRadius = 130;
            const step = 360 / 26;
            const polar = (r, deg) => {
              const a = deg * Math.PI / 180;
              return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
            };
            return Array.from({ length: 26 }, (_, i) => {
              const letter = String.fromCharCode(65 + i);
              const center = -90 + i * step;
              const a = polar(radius, center - step / 2);
              const b = polar(radius, center + step / 2);
              const label = polar(labelRadius, center);
              const path = `M ${cx} ${cy} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`;
              return `<path d="${path}" fill="${colors[i % colors.length]}" stroke="#fff" stroke-width="3"/><text x="${label.x.toFixed(2)}" y="${label.y.toFixed(2)}" text-anchor="middle" dominant-baseline="central">${letter}</text>`;
            }).join("");
          })()}</svg></div>
        </div><button class="primary-button" id="spin-button">✦ SPIN THE WHEEL</button></div>
        <div class="wheel-result" id="wheel-result"><span class="muted-label">YOUR LETTER</span><strong>?</strong><p>Spin to reveal a letter!</p></div>
      </div>
      <div class="picture-area hidden" id="picture-area"></div>
      <div class="feedback-slot" id="game-feedback" aria-live="polite"></div>${ctx.controls()}`;
    ctx.bindControls({ repeat: replay, pause: togglePause, skip, exit: ctx.exit });
    const spinButton = ctx.root.querySelector("#spin-button");
    spinButton.addEventListener("click", spin);
    if (!introductionStarted) {
      introductionStarted = true;
      spinButton.disabled = true;
      playGameIntroduction(ctx, "game-03-introduction", () => {
        if (!paused && session.index === 0) spinButton.disabled = false;
      });
    }
  }
  function spin() {
    if (paused) return;
    ctx.audio.playSoundEffect("wheel-spin");
    const wheel = ctx.root.querySelector("#letter-wheel");
    const button = ctx.root.querySelector("#spin-button");
    button.disabled = true;
    wheel.classList.remove("spinning");
    wheel.style.transform = "rotate(0deg)";
    const targetIndex = current.target.lower.charCodeAt(0) - 97;
    const sliceAngle = 360 / 26;
    // Each label starts at the center of its own slice. Rotate the chosen
    // label beneath the stationary top pointer after several full turns.
    const alignment = (360 - (targetIndex * sliceAngle)) % 360;
    const finalRotation = 3600 + alignment;
    const spinAnimation = wheel.animate([
      { transform: "rotate(0deg)", offset: 0, easing: "linear" },
      { transform: "rotate(2520deg)", offset: 0.60, easing: "cubic-bezier(.18,.72,.25,1)" },
      { transform: "rotate(3240deg)", offset: 0.78, easing: "cubic-bezier(.16,.68,.22,1)" },
      { transform: "rotate(3600deg)", offset: 0.86, easing: "cubic-bezier(.12,.7,.2,1)" },
      { transform: `rotate(${finalRotation}deg)`, offset: 1 }
    ], { duration: 5400, fill: "forwards", easing: "linear" });
    spinAnimation.finished.then(() => {
      wheel.style.transform = `rotate(${finalRotation}deg)`;
      wheel.classList.add("wheel-stopped");
      const result = ctx.root.querySelector("#wheel-result");
      result.innerHTML = `<span class="muted-label">YOUR LETTER</span><strong>${current.target.upper} ${current.target.lower}</strong><p>Say the letter name and its sound.</p>
        <div class="sound-actions"><button class="secondary-button" id="name-audio">▶ Letter name</button><button class="secondary-button" id="sound-audio">♫ Letter sound</button></div>`;
      ctx.root.querySelector("#name-audio").addEventListener("click", () => ctx.audio.playLetterName(current.target.lower));
      ctx.root.querySelector("#sound-audio").addEventListener("click", () => ctx.audio.playPhoneme(current.target.lower));
      const area = ctx.root.querySelector("#picture-area");
      area.classList.remove("hidden");
      area.innerHTML = `<h2>Which picture begins with ${current.target.phoneme}?</h2><div class="picture-choices">${current.pictures.map(p =>
        `<button class="picture-choice" data-word="${p.word}"><div class="picture-placeholder picture-emoji">${pictureArt(p.word)}</div><strong>${p.word}</strong></button>`).join("")}</div>`;
      area.querySelectorAll("[data-word]").forEach(b => b.addEventListener("click", () => answer(b.dataset.word)));
      button.textContent = "Letter revealed!";
    }).catch(() => {
      // The animation may be cancelled if the game screen is replaced.
    });
  }
  function replay() {
    if (!current) return;
    ctx.audio.playLetterName(current.target.lower);
    setTimeout(() => ctx.audio.playPhoneme(current.target.lower), 700);
  }
  function answer(word) {
    if (session.locked || paused) return;
    const correct = current.pictures.find(p => p.correct).word;
    const ok = word === correct;
    recordAnswer(session, ok);
    ctx.audio.playFeedback(ok ? "correct" : "try-again");
    ctx.root.querySelectorAll("[data-word]").forEach(b => {
      b.disabled = true;
      if (b.dataset.word === correct) b.classList.add("is-correct");
      else if (b.dataset.word === word) b.classList.add("is-wrong");
    });
    showFeedback(ctx.root.querySelector("#game-feedback"), ok ? "Great discovery! That picture begins with the sound." : "Good thinking! Let's discover the next letter.", ok ? "success" : "encourage");
    ctx.onAnswer(ok); setTimeout(next, 1200);
  }
  function skip() { if (!session.locked) { skipQuestion(session); ctx.onSkip(); next(); } }
  function next() { if (advance(session)) render(); else finish(); }
  function togglePause() {
    paused = !paused;
    const b = ctx.root.querySelector("#spin-button");
    if (b) b.disabled = paused || b.textContent === "Letter revealed!";
    const controls = ctx.root.querySelectorAll("[data-word], #name-audio, #sound-audio");
    controls.forEach(control => control.disabled = paused);
  }
  function finish() { ctx.root.innerHTML = finishMarkup(summarizeSession(session)); ctx.audio.playCompletionVoice?.(); ctx.bindFinish(() => startWheelGame(ctx)); }
  render();
}

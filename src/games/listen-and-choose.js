import { createMatchingQuestions } from "../core/question-generator.js";
import { gameHeader, finishMarkup, playGameIntroduction } from "./game-helpers.js";
import { pictureArt } from "../core/picture-art.js";
import { showFeedback } from "../core/feedback.js";

export function startListenGame(ctx) {
  const activity = createMatchingQuestions(5);
  const total = activity.pairs.length;
  const matchedLetters = new Set();
  const matchedPictures = new Set();
  const wrongReveals = new Set();
  let selectedLetter = null;
  let stars = 0;
  let paused = false;
  let introFinished = false;
  let matchingBusy = false;
  let connectorTimer = null;

  const letterMarkup = letter => `<button class="matching-letter" data-match-letter="${letter.upper}" aria-label="Letter ${letter.upper}" ${paused || matchingBusy || matchedLetters.has(letter.upper) ? "disabled" : ""}>${letter.upper}</button>`;
  const pictureMarkup = picture => {
    return `<button class="matching-picture" data-match-picture="${picture.letter}" aria-label="Picture ${picture.word}" ${paused || matchingBusy || matchedPictures.has(picture.letter) || wrongReveals.has(picture.letter) ? "disabled" : ""}>
      <span class="matching-picture-art" aria-hidden="true">${pictureArt(picture.word)}</span><strong>${picture.word}</strong>
    </button>`;
  };

  function completedCount() {
    return matchedPictures.size + wrongReveals.size;
  }

  function render() {
    if (completedCount() >= total) return finish();
    const completed = completedCount();
    ctx.root.innerHTML = `${gameHeader("Match the Initial Letter", "Choose a letter on the left, then match it to the picture that begins with its sound.", completed, total)}
      <section class="matching-instructions">
        <div class="matching-instruction-icon" aria-hidden="true">🔤</div>
        <div><h2>Match the letter to its picture!</h2><p>Choose one letter on the left. Then choose the picture on the right that begins with that letter's sound.</p></div>
        <div class="matching-stars" aria-live="polite"><strong id="matching-star-count">${stars} ★</strong><small>STARS EARNED</small></div>
      </section>
      <section class="matching-board" id="matching-board">
        <svg class="matching-connector-layer" id="matching-connectors" aria-hidden="true"></svg>
        <div class="matching-column matching-letter-column"><h3>LETTER SIDE</h3><div class="matching-items matching-letter-items">${activity.letters.map(letterMarkup).join("")}</div></div>
        <div class="matching-column matching-picture-column"><h3>PICTURE SIDE</h3><div class="matching-items matching-picture-items">${activity.pictures.map(pictureMarkup).join("")}</div></div>
      </section>
      <div class="feedback-slot" id="game-feedback" aria-live="polite">${introFinished ? "Choose a letter to begin matching!" : "Listen to the instructions first."}</div>
      <p class="matching-progress-note"><span id="matching-progress">${completed} of ${total}</span> items completed · Correct matches earn stars.</p>
      ${ctx.controls().replace("↻ Repeat sound", "↻ Hear instructions").replace("→ Next question", "How to play")}`;

    ctx.bindControls({
      repeat: () => { if (!paused) ctx.audio.playInstruction("game-02-introduction"); },
      pause: togglePause,
      skip: () => { if (!paused) showFeedback(ctx.root.querySelector("#game-feedback"), "Match every pair to complete the activity. You can do it!", "encourage"); },
      exit: ctx.exit
    });
    ctx.root.querySelectorAll("[data-match-letter]").forEach(button => button.addEventListener("click", () => chooseLetter(button.dataset.matchLetter)));
    ctx.root.querySelectorAll("[data-match-picture]").forEach(button => button.addEventListener("click", () => choosePicture(button.dataset.matchPicture)));
    updateSelection();
    drawSavedConnectors();
    wrongReveals.forEach(letter => showCorrectReveal(letter));

    if (!introFinished) {
      setBoardDisabled(true);
      playGameIntroduction(ctx, "game-02-introduction", () => {
        introFinished = true;
        if (!paused) setBoardDisabled(false);
        showFeedback(ctx.root.querySelector("#game-feedback"), "Choose a letter on the left, then find its picture!", "info");
      });
    }
  }

  function setBoardDisabled(disabled) {
    ctx.root.querySelectorAll("[data-match-letter], [data-match-picture]").forEach(button => {
      const done = button.hasAttribute("data-match-letter")
        ? matchedLetters.has(button.dataset.matchLetter)
        : matchedPictures.has(button.dataset.matchPicture) || wrongReveals.has(button.dataset.matchPicture);
      button.disabled = disabled || paused || matchingBusy || done;
    });
  }

  function updateSelection() {
    ctx.root.querySelectorAll("[data-match-letter]").forEach(button => button.classList.toggle("is-selected", button.dataset.matchLetter === selectedLetter));
  }

  function chooseLetter(letter) {
    if (paused || matchingBusy || !introFinished || matchedLetters.has(letter)) return;
    selectedLetter = letter;
    updateSelection();
    showFeedback(ctx.root.querySelector("#game-feedback"), `You chose ${letter}. Now find the picture that begins with /${letter.toLowerCase()}/.`, "info");
  }

  function choosePicture(pictureLetter) {
    if (paused || matchingBusy || !introFinished || matchedPictures.has(pictureLetter)) return;
    if (!selectedLetter) {
      showFeedback(ctx.root.querySelector("#game-feedback"), "Choose a letter on the left first!", "encourage");
      return;
    }
    const picture = activity.pairs.find(pair => pair.target.upper === pictureLetter)?.picture;
    if (!picture) return;
    if (selectedLetter !== pictureLetter) {
      matchingBusy = true;
      ctx.audio.playFeedback("try-again");
      const card = ctx.root.querySelector(`[data-match-picture="${pictureLetter}"]`);
      if (card) {
        wrongReveals.add(pictureLetter);
        showCorrectReveal(pictureLetter);
        card.disabled = true;
      }
      showFeedback(ctx.root.querySelector("#game-feedback"), `Good try! ${picture.word} begins with ${pictureLetter}. Let's move to the next one.`, "encourage");
      ctx.onAnswer(false);
      clearTimeout(connectorTimer);
      connectorTimer = setTimeout(() => {
        selectedLetter = null;
        matchingBusy = false;
        if (completedCount() >= total) finish();
        else render();
      }, 900);
      return;
    }
    correctMatch(selectedLetter, pictureLetter);
  }

  function showCorrectReveal(pictureLetter) {
    const card = ctx.root.querySelector(`[data-match-picture="${pictureLetter}"]`);
    if (!card) return;
    card.classList.add("matching-wrong-pick");
    if (!card.querySelector(".matching-correct-reveal")) {
      const reveal = document.createElement("span");
      reveal.className = "matching-correct-reveal";
      reveal.textContent = pictureLetter;
      reveal.setAttribute("aria-label", `Correct letter ${pictureLetter}`);
      card.append(reveal);
    }
  }

  function drawSavedConnectors() {
    const board = ctx.root.querySelector("#matching-board");
    const svg = ctx.root.querySelector("#matching-connectors");
    if (!board || !svg) return;
    const rect = board.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${board.clientWidth} ${board.clientHeight}`);
    activity.pairs.forEach(pair => {
      const letter = pair.target.upper;
      if (!matchedLetters.has(letter)) return;
      const left = ctx.root.querySelector(`[data-match-letter="${letter}"]`);
      const right = ctx.root.querySelector(`[data-match-picture="${letter}"]`);
      if (!left || !right) return;
      const a = left.getBoundingClientRect(), b = right.getBoundingClientRect();
      const x1 = a.right - rect.left, y1 = a.top + a.height / 2 - rect.top;
      const x2 = b.left - rect.left, y2 = b.top + b.height / 2 - rect.top;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("class", "matching-connector-path matching-connector-static");
      path.setAttribute("d", `M ${x1} ${y1} Q ${(x1+x2)/2} ${(y1+y2)/2} ${x2} ${y2}`);
      svg.append(path);
    });
  }

  function correctMatch(letter, pictureLetter) {
    matchingBusy = true;
    setBoardDisabled(true);
    const letterCard = ctx.root.querySelector(`[data-match-letter="${letter}"]`);
    const pictureCard = ctx.root.querySelector(`[data-match-picture="${pictureLetter}"]`);
    if (!letterCard || !pictureCard) { matchingBusy = false; return; }
    const board = ctx.root.querySelector("#matching-board");
    const svg = ctx.root.querySelector("#matching-connectors");
    const boardRect = board.getBoundingClientRect();
    const leftRect = letterCard.getBoundingClientRect();
    const rightRect = pictureCard.getBoundingClientRect();
    const x1 = leftRect.left + leftRect.width / 2 - boardRect.left;
    const y1 = leftRect.top + leftRect.height / 2 - boardRect.top;
    const x2 = rightRect.left + rightRect.width / 2 - boardRect.left;
    const y2 = rightRect.top + rightRect.height / 2 - boardRect.top;
    const controlX = (x1 + x2) / 2 - 24;
    const controlY = (y1 + y2) / 2;
    svg.setAttribute("viewBox", `0 0 ${board.clientWidth} ${board.clientHeight}`);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "matching-connector-path");
    path.setAttribute("d", `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`);
    svg.append(path);
    letterCard.classList.add("matching-success-pulse");
    pictureCard.classList.add("matching-success-pulse");
    ctx.audio.playFeedback("correct");
    stars += 1;
    ctx.onAnswer(true);
    ctx.root.querySelector("#matching-star-count").textContent = `${stars} ★`;
    ctx.root.querySelector("#matching-progress").textContent = `${stars} of ${total}`;
    const questionNumber = ctx.root.querySelector(".question-count strong");
    if (questionNumber) questionNumber.textContent = String(Math.min(completedCount() + 1, total));
    const progressValue = ctx.root.querySelector(".progress-value");
    if (progressValue) progressValue.style.width = `${(completedCount() / total) * 100}%`;
    showFeedback(ctx.root.querySelector("#game-feedback"), `Wonderful! ${letter} matches ${pictureCard.querySelector("strong").textContent}! You earned a star!`, "success");
    clearTimeout(connectorTimer);
    connectorTimer = setTimeout(() => {
      matchedLetters.add(letter);
      matchedPictures.add(pictureLetter);
      selectedLetter = null;
      matchingBusy = false;
      if (completedCount() >= total) finish();
      else render();
    }, 950);
  }

  function togglePause() {
    paused = !paused;
    setBoardDisabled(!introFinished);
    const button = ctx.root.querySelector('[data-action="pause"]');
    if (button) button.textContent = paused ? "▶ Resume" : "Ⅱ Pause";
    if (!paused && introFinished) setBoardDisabled(false);
    if (paused) showFeedback(ctx.root.querySelector("#game-feedback"), "Activity paused. Press Resume when you are ready.", "info");
  }

  function finish() {
    clearTimeout(connectorTimer);
    ctx.root.innerHTML = finishMarkup({ score: stars, total }).replace("Correct on first response", "Correct pairs matched");
    ctx.audio.playCompletionVoice?.();
    ctx.bindFinish(() => startListenGame(ctx));
  }

  render();
}

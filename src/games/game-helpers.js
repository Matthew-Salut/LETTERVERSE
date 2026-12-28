export function gameHeader(title, instruction, index, total) {
  const progress = Math.round((index / total) * 10) * 10;
  return `<div class="game-heading"><div><p class="eyebrow">LETTERVERSE ACTIVITY</p><h1>${title}</h1><p class="instruction">${instruction}</p></div>
    <div class="question-count"><strong>${Math.min(index + 1, total)}</strong><span> / ${total}</span><small>QUESTION</small></div></div>
    <div class="progress-track"><span class="progress-value progress-${progress}"></span></div>`;
}

export function letterButton(letter, style = "") {
  return `<button class="letter-choice ${style}" data-letter="${letter.upper}" aria-label="Choose letter ${letter.upper}">
    <span>${letter.upper}</span><small>${letter.lower}</small></button>`;
}

export function finishMarkup(summary) {
  return `<section class="completion-card"><div class="completion-icon">★</div><p class="eyebrow">ACTIVITY COMPLETE</p>
    <h1>Wonderful work!</h1><p>You finished all ${summary.total} questions.</p>
    <div class="score-display"><strong>${summary.score}</strong><span> / ${summary.total}</span></div>
    <p class="score-caption">Correct on first response</p>
    <div class="result-actions"><button class="primary-button" data-action="replay">Play again</button><button class="secondary-button" data-action="menu">Game menu</button></div>
    <p class="assessment-note">This is a group activity score, not an individual mastery assessment.</p></section>`;
}


export function playGameIntroduction(ctx, instructionId, onComplete = () => {}) {
  const play = typeof ctx.audio.playInstructionAndWait === "function"
    ? ctx.audio.playInstructionAndWait(instructionId)
    : ctx.audio.playInstruction(instructionId);
  Promise.resolve(play).then(onComplete).catch(error => {
    console.warn(`[LETTERVERSE] Introduction audio unavailable: ${instructionId}`, error);
    onComplete();
  });
}

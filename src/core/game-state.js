export function createSession(gameId, questions) {
  return {
    gameId, questions, index: 0, score: 0, correctFirstTry: 0,
    answered: 0, skipped: 0, paused: false, locked: false,
    startedAt: Date.now(), endedAt: null
  };
}

export function recordAnswer(session, isCorrect) {
  if (session.locked || session.index >= session.questions.length) return false;
  session.answered += 1;
  if (isCorrect) {
    session.score += 1;
    session.correctFirstTry += 1;
  }
  session.locked = true;
  return true;
}

export function advance(session) {
  if (session.index >= session.questions.length) return false;
  session.index += 1;
  session.locked = false;
  if (session.index >= session.questions.length) session.endedAt = Date.now();
  return session.index < session.questions.length;
}

export function skipQuestion(session) {
  if (session.index >= session.questions.length || session.locked) return false;
  session.skipped += 1;
  session.answered += 1;
  session.locked = true;
  return true;
}

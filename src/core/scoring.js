export function summarizeSession(session) {
  const total = session.questions.length;
  return {
    gameId: session.gameId,
    score: session.score,
    total,
    percentage: total ? Math.round((session.score / total) * 100) : 0,
    correctFirstTry: session.correctFirstTry,
    skipped: session.skipped,
    answered: session.answered,
    durationMs: (session.endedAt ?? Date.now()) - session.startedAt
  };
}

// Session results are group/game activity indicators, not individual mastery records.

import { PHONICS, getOnsetLetters } from "./phonics-data.js";
import { sampleUnique, choiceSet, shuffle } from "../utils/randomizer.js";

export function createSoundQuestions(count = 10, random = Math.random) {
  const targets = sampleUnique(PHONICS, count, random);
  return targets.map(target => ({
    id: `sound-${target.lower}`,
    target,
    choices: choiceSet(target, PHONICS, 4, random)
  }));
}

export function createOnsetQuestions(count = 10, random = Math.random) {
  const pool = getOnsetLetters();
  const targets = sampleUnique(pool, count, random);
  return targets.map(target => {
    const distractors = sampleUnique(pool.filter(x => x.upper !== target.upper), 3, random);
    const pictures = [
      { word: target.example, letter: target.upper, correct: true, image: target.imagePath },
      ...distractors.map(x => ({ word: x.example, letter: x.upper, correct: false, image: x.imagePath }))
    ];
    return { id: `onset-${target.lower}`, target, pictures: sampleUnique(pictures, pictures.length, random) };
  });
}

export function createPictureSoundQuestions(count = 10, random = Math.random) {
  const pool = getOnsetLetters();
  const targets = sampleUnique(pool, count, random);
  return targets.map(target => {
    const usedWords = new Set([target.example.toLowerCase()]);
    const distractors = sampleUnique(
      pool.filter(item => item.upper !== target.upper && !usedWords.has(item.example.toLowerCase())),
      3,
      random
    );
    const pictures = [
      { word: target.example, letter: target.upper, correct: true, image: target.imagePath },
      ...distractors.map(item => ({ word: item.example, letter: item.upper, correct: false, image: item.imagePath }))
    ];
    // Keep each question's four picture labels unique even if the phonics data changes later.
    const uniquePictures = [...new Map(pictures.map(item => [item.word.toLowerCase(), item])).values()];
    return { id: `picture-sound-${target.lower}`, target, pictures: sampleUnique(uniquePictures, uniquePictures.length, random) };
  });
}

export function createMissingLetterQuestions(count = 10, random = Math.random) {
  return createOnsetQuestions(count, random).map(q => ({
    ...q,
    incompleteWord: `_${q.target.example.slice(1)}`,
    choices: choiceSet(q.target, getOnsetLetters(), 3, random)
  }));
}

/**
 * Five unique initial-sound letter/picture pairs for Game 2.
 * Letters and picture cards are shuffled independently so learners must match them.
 */
export function createMatchingQuestions(count = 5, random = Math.random) {
  const pairs = sampleUnique(getOnsetLetters(), count, random).map(target => ({
    id: `match-${target.lower}`,
    target,
    picture: { word: target.example, letter: target.upper, image: target.imagePath }
  }));
  return {
    pairs,
    letters: shuffle(pairs.map(pair => pair.target), random),
    pictures: shuffle(pairs.map(pair => pair.picture), random)
  };
}

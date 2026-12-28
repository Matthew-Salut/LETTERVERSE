export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function sampleUnique(items, count, random = Math.random) {
  if (count > items.length) throw new RangeError(`Cannot sample ${count} unique items from ${items.length}.`);
  return shuffle(items, random).slice(0, count);
}

export function choiceSet(target, pool, count = 4, random = Math.random) {
  const distractors = pool.filter(x => x.upper !== target.upper);
  const selected = sampleUnique(distractors, count - 1, random);
  return shuffle([target, ...selected], random);
}

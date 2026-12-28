/**
 * Primary instructional sound set for this prototype.
 * Accent-sensitive and context-dependent correspondences are documented in docs/PHONICS_CONTENT.md.
 * X is available on the alphabet learning page but excluded from initial-sound picture rounds:
 * its common /ks/ sound is not a reliable word-initial phoneme in familiar beginner vocabulary.
 */
export const PHONICS = [
  ["A","a","ay","/æ/","apple","apple",true],
  ["B","b","bee","/b/","ball","ball",true],
  ["C","c","see","/k/","cat","cat",true],
  ["D","d","dee","/d/","dog","dog",true],
  ["E","e","ee","/ɛ/","egg","egg",true],
  ["F","f","ef","/f/","fish","fish",true],
  ["G","g","jee","/g/","goat","goat",true],
  ["H","h","aych","/h/","hat","hat",true],
  ["I","i","eye","/ɪ/","igloo","igloo",true],
  ["J","j","jay","/dʒ/","jam","jam",true],
  ["K","k","kay","/k/","kite","kite",true],
  ["L","l","el","/l/","lion","lion",true],
  ["M","m","em","/m/","moon","moon",true],
  ["N","n","en","/n/","nest","nest",true],
  ["O","o","oh","/ɒ/","octopus","octopus",true],
  ["P","p","pee","/p/","pig","pig",true],
  ["Q","q","cue","/kw/","queen","queen",true],
  ["R","r","ar","/r/","rabbit","rabbit",true],
  ["S","s","ess","/s/","sun","sun",true],
  ["T","t","tee","/t/","turtle","turtle",true],
  ["U","u","you","/ʌ/","umbrella","umbrella",true],
  ["V","v","vee","/v/","van","van",true],
  ["W","w","double-you","/w/","web","web",true],
  ["X","x","ex","/ks/","fox","fox",false],
  ["Y","y","why","/j/","yo-yo","yo-yo",true],
  ["Z","z","zee","/z/","zebra","zebra",true]
].map(([upper, lower, name, phoneme, example, image, onsetEligible]) => ({
  upper, lower, name, phoneme, example, image, onsetEligible,
  nameAudio: `assets/audio/letter-names/name-${lower}.wav`,
  soundAudio: `assets/audio/letter-sounds/sound-${lower}.wav`,
  imagePath: `assets/images/pictures/${image}.svg`
}));

export const getLetter = (letter) => PHONICS.find(x => x.upper === String(letter).toUpperCase()) ?? null;
export const getOnsetLetters = () => PHONICS.filter(x => x.onsetEligible);

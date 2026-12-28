import test from "node:test";
import assert from "node:assert/strict";
import { PHONICS } from "../../src/core/phonics-data.js";

test("all four game modules are distinct source modules", async () => {
  const paths = [
    "../../src/games/pop-the-correct-letter.js",
    "../../src/games/listen-and-choose.js",
    "../../src/games/spin-the-letter-wheel.js",
    "../../src/games/guess-the-missing-letter.js"
  ];
  for (const p of paths) {
    const mod = await import(p);
    assert.equal(typeof Object.values(mod)[0], "function");
  }
});
test("Game 2 no longer uses phoneme-choice playback and keeps the A-Z data intact", async () => {
  const fs = await import("node:fs/promises");
  const source = await fs.readFile(new URL("../../src/games/listen-and-choose.js", import.meta.url), "utf8");
  assert.match(source, /createMatchingQuestions/);
  assert.doesNotMatch(source, /playPhoneme|playLetterName|data-phoneme/);
  assert.equal(PHONICS.length, 26);
});


test("Game 2 is the five-pair persistent initial-letter matching activity", async () => {
  const fs = await import("node:fs/promises");
  const source = await fs.readFile(new URL("../../src/games/listen-and-choose.js", import.meta.url), "utf8");
  assert.match(source, /createMatchingQuestions\(5\)/);
  assert.match(source, /data-match-letter/);
  assert.match(source, /data-match-picture/);
  assert.match(source, /matching-connector-path/);
  assert.match(source, /matching-correct-reveal/);
  assert.match(source, /stars \+= 1/);
  assert.match(source, /matchedLetters\.add\(letter\)/);
  assert.match(source, /matchedPictures\.add\(pictureLetter\)/);
  assert.match(source, /wrongReveals\.add\(pictureLetter\)/);
  assert.match(source, /drawSavedConnectors/);
  assert.match(source, /playGameIntroduction\(ctx, "game-02-introduction"/);
  assert.doesNotMatch(source, /createSoundQuestions|data-phoneme|phonemeButton|playPhoneme/);
});

test("each game calls its own spoken instruction at entry", async () => {
  const fs = await import("node:fs/promises");
  const cases = [
    ["../../src/games/pop-the-correct-letter.js", "game-01-introduction"],
    ["../../src/games/listen-and-choose.js", "game-02-introduction"],
    ["../../src/games/spin-the-letter-wheel.js", "game-03-introduction"],
    ["../../src/games/guess-the-missing-letter.js", "game-04-introduction"]
  ];
  for (const [path, id] of cases) {
    const source = await fs.readFile(new URL(path, import.meta.url), "utf8");
    assert.ok(source.includes(id), `${path} should play ${id}`);
    assert.match(source, /playGameIntroduction/);
  }
});

test("v1.3.9 wheel size refinement keeps larger labels responsive", async () => {
  const fs = await import("node:fs/promises");
  const css = await fs.readFile(new URL("../../styles.css", import.meta.url), "utf8");
  assert.match(css, /LETTERVERSE v1\.3\.9: slightly larger Game 3 wheel/);
  assert.match(css, /--wheel-size:clamp\(240px,36vh,330px\)/);
  assert.match(css, /font-size:23px/);
  assert.match(css, /@media\(max-width:600px\)[\s\S]*?--wheel-size:235px/);
});

test("Game 3 wheel renders 26 separate letter slots with a stationary pointer and slow final stop", async () => {
  const fs = await import("node:fs/promises");
  const source = await fs.readFile(new URL("../../src/games/spin-the-letter-wheel.js", import.meta.url), "utf8");
  const css = await fs.readFile(new URL("../../styles.css", import.meta.url), "utf8");
  assert.match(source, /Array\.from\(\{ length: 26 \}/);
  assert.match(source, /class="wheel-pointer"/);
  assert.match(source, /wheel\.animate\(/);
  assert.match(source, /offset: 0\.86/);
  assert.match(source, /duration: 5400/);
  assert.match(source, /targetIndex \* sliceAngle/);
  assert.match(css, /\.wheel-pointer\s*\{/);
  assert.match(css, /\.wheel-stage \.wheel-letter\s*\{/);
  assert.match(css, /\.wheel-stage \.wheel:before\{content:none!important\}/);
});


test("Game 3 uses 26 visible SVG letter sectors and removes the duplicate pointer glyph", async () => {
  const fs = await import("node:fs/promises");
  const source = await fs.readFile(new URL("../../src/games/spin-the-letter-wheel.js", import.meta.url), "utf8");
  const css = await fs.readFile(new URL("../../styles.css", import.meta.url), "utf8");
  assert.match(source, /class="wheel-svg" viewBox="0 0 400 400"/);
  assert.match(source, /Array\.from\(\{ length: 26 \}/);
  assert.match(source, /const center = -90 \+ i \* step/);
  assert.match(source, /<path d="\$\{path\}" fill="\$\{colors\[i % colors\.length\]\}"/);
  assert.match(source, /<text x="\$\{label\.x\.toFixed\(2\)\}" y="\$\{label\.y\.toFixed\(2\)\}"/);
  assert.match(source, /<div class="wheel-pointer" aria-hidden="true"><\/div>/);
  assert.doesNotMatch(source, /wheel-pointer[^\n]*>▼/);
  assert.match(css, /\.wheel-stage \.wheel > \.wheel-svg\s*\{/);
  assert.match(css, /\.wheel-stage \.wheel > \.wheel-svg text\s*\{/);
  assert.match(css, /\.wheel-stage \.wheel-pointer\s*\{[^}]*font-size:\s*0 !important/s);
});

test("welcome and alphabet introduction scripts map to their exact audio assets", async () => {
  const fs = await import("node:fs/promises");
  const doc = await fs.readFile(new URL("../../docs/VOICEOVER/WELCOME_AND_ALPHABET_VO.md", import.meta.url), "utf8");
  assert.match(doc, /assets\/audio\/instructions\/welcome\.wav/);
  assert.match(doc, /Welcome to Letterverse! Let's learn through play\./);
  assert.match(doc, /assets\/audio\/instructions\/alphabet-introduction\.wav/);
  assert.match(doc, /Let's explore the letters of the alphabet\. Choose a letter to learn its name and sound\./);
});

test("Game 2 uses a dedicated instruction and background music track", async () => {
  const fs = await import("node:fs/promises");
  const app = await fs.readFile(new URL("../../src/app.js", import.meta.url), "utf8");
  const audio = await fs.readFile(new URL("../../src/core/audio-manager.js", import.meta.url), "utf8");
  const doc = await fs.readFile(new URL("../../docs/VOICEOVER/GAME_02_LISTEN_VO.md", import.meta.url), "utf8");
  assert.match(app, /game-01-music/);
  assert.match(app, /game-02-music/);
  assert.match(app, /game-03-music/);
  assert.match(app, /game-04-music/);
  assert.match(audio, /async startMusic\(track = "background-music"\)/);
  assert.match(doc, /game-02-introduction\.wav/);
  assert.match(doc, /Five different initial letters/);
  assert.match(doc, /game-02-music\.wav/);
});


test("LETTERVERSE appears once in the persistent application header", async () => {
  const fs = await import("node:fs/promises");
  const helpers = await fs.readFile(new URL("../../src/games/game-helpers.js", import.meta.url), "utf8");
  const html = await fs.readFile(new URL("../../index.html", import.meta.url), "utf8");
  assert.ok(html.includes('LETTER<span class="brand-accent">VERSE</span>'));
  assert.equal((html.match(/brand-mark/g) || []).length, 1);
  assert.doesNotMatch(helpers, /game-brand-header/);
});

test("Game 2 wrong matches resolve the picture, reveal its letter, and advance toward the results screen", async () => {
  const fs = await import("node:fs/promises");
  const source = await fs.readFile(new URL("../../src/games/listen-and-choose.js", import.meta.url), "utf8");
  assert.match(source, /function completedCount\(\)/);
  assert.match(source, /matchedPictures\.size \+ wrongReveals\.size/);
  assert.match(source, /wrongReveals\.has\(picture\.letter\) \? "disabled"/);
  assert.match(source, /Good try! \$\{picture\.word\} begins with \$\{pictureLetter\}\. Let's move to the next one\./);
  assert.match(source, /if \(completedCount\(\) >= total\) finish\(\)/);
  assert.match(source, /ctx\.onAnswer\(false\)/);
  assert.match(source, /Correct pairs matched/);
});

import { PHONICS } from "./core/phonics-data.js";
import { AudioManager } from "./core/audio-manager.js";
import { renderPage } from "./core/navigation.js";
import { teacherControlsMarkup } from "./components/teacher-controls.js";
import { startPopGame } from "./games/pop-the-correct-letter.js";
import { startListenGame } from "./games/listen-and-choose.js";
import { startWheelGame } from "./games/spin-the-letter-wheel.js";
import { startMissingGame } from "./games/guess-the-missing-letter.js";

const root = document.querySelector("#app");
const audio = new AudioManager();
let activeGame = null;
let scoreSnapshot = { correct: 0, skipped: 0 };

function welcome() {
  activeGame = null; audio.stopVoice();
  renderPage(root, `<section class="hero">
    <div class="hero-copy"><p class="eyebrow">A LITTLE ADVENTURE IN EVERY LETTER</p>
      <h1>Welcome to <span>LETTERVERSE!</span></h1>
      <p class="hero-description">Let's explore letters, discover their sounds, and learn through play.</p>
      <div class="hero-actions"><button class="primary-button" id="start-learning">Start learning <span>→</span></button>
      <button class="secondary-button" id="open-games">Go to games</button></div>
      <p class="teacher-note">✦ A teacher-guided learning adventure</p>
    </div>
    <div class="hero-art"><div class="sunburst"></div><div class="hero-letter letter-a">A</div><div class="hero-letter letter-b">B</div><div class="hero-letter letter-c">C</div><div class="mascot" aria-label="Friendly learning robot">🤖</div><div class="art-caption">🌈 ABC • SOUND • PLAY ⭐</div><div class="floating-star star-one">⭐</div><div class="floating-star star-two">🌼</div></div>
  </section>`);
  root.querySelector("#start-learning").addEventListener("click", () => { audio.startMusic(); alphabetPage(); audio.playInstruction("welcome"); });
  root.querySelector("#open-games").addEventListener("click", () => { audio.startMusic(); gameMenu(); });
}

function alphabetPage() {
  audio.stopVoice();
  renderPage(root, `<section class="page-section"><div class="page-title"><div><p class="eyebrow">EXPLORE THE ALPHABET</p><h1>Meet the letters!</h1><p>Choose a letter to see its name, sound, and example word.</p></div><button class="secondary-button" id="back-home">← Home</button></div>
    <div class="alphabet-layout"><div class="alphabet-grid">${PHONICS.map(x => `<button class="alphabet-tile" data-letter="${x.upper}">${x.upper}<small>${x.lower}</small></button>`).join("")}</div>
    <aside class="letter-detail" id="letter-detail"><span class="detail-kicker">YOUR LETTER</span><strong class="detail-letter">A a</strong><h2>Apple</h2><p>Letter name: <b>ay</b></p><p>Primary sound: <b>/æ/</b></p><div class="detail-actions"><button class="secondary-button" id="play-name">▶ Letter name</button><button class="secondary-button" id="play-phoneme">♫ Letter sound</button></div><p class="audio-note" id="audio-status">🔊 Tap a button to hear this letter. Starter audio is included offline.</p></aside></div>
    <div class="bottom-actions"><button class="primary-button" id="to-games">Let's play games →</button></div></section>`);
  root.querySelector("#back-home").addEventListener("click", welcome);
  root.querySelector("#to-games").addEventListener("click", gameMenu);
  let selected = PHONICS[0];
  const detail = root.querySelector("#letter-detail");
  function showLetter(item) {
    selected = item;
    detail.querySelector(".detail-letter").textContent = `${item.upper} ${item.lower}`;
    detail.querySelector("h2").textContent = item.example;
    detail.querySelectorAll("p")[0].innerHTML = `Letter name: <b>${item.name}</b>`;
    detail.querySelectorAll("p")[1].innerHTML = `Primary sound: <b>${item.phoneme}</b>`;
    detail.querySelector("#audio-status").textContent = "🔊 Tap a button to hear the letter name or its sound.";
    root.querySelectorAll(".alphabet-tile").forEach(b => b.classList.toggle("selected", b.dataset.letter === item.upper));
  }
  root.querySelectorAll(".alphabet-tile").forEach(b => b.addEventListener("click", () => showLetter(PHONICS.find(x => x.upper === b.dataset.letter))));
  detail.querySelector("#play-name").addEventListener("click", async () => { const result = await audio.playLetterName(selected.lower); detail.querySelector("#audio-status").textContent = result.status === "playing" ? "🔊 Listen to the letter name!" : "Audio file could not be played. Check the audio folder."; });
  detail.querySelector("#play-phoneme").addEventListener("click", async () => { const result = await audio.playPhoneme(selected.lower); detail.querySelector("#audio-status").textContent = result.status === "playing" ? "🎵 Listen to the letter sound!" : "Audio file could not be played. Check the audio folder."; });
  showLetter(selected);
}

function gameMenu() {
  activeGame = null; audio.stopVoice(); audio.startMusic("background-music");
  renderPage(root, `<section class="page-section"><div class="page-title"><div><p class="eyebrow">CHOOSE YOUR ADVENTURE</p><h1>Let's play and learn!</h1><p>Four different ways to explore letters and sounds.</p></div><button class="secondary-button" id="menu-home">← Home</button></div>
    <div class="game-card-grid">
      <button class="game-card card-coral" data-game="pop"><span class="game-number">01</span><span class="game-icon">🫧</span><strong>Pop the Correct Letter</strong><small>Listen to a sound and pop its letter bubble.</small><span class="card-cta">Play game →</span></button>
      <button class="game-card card-blue" data-game="listen"><span class="game-number">02</span><span class="game-icon">👂</span><strong>Match the Initial Letter</strong><small>Match each letter to the picture that begins with its sound.</small><span class="card-cta">Play game →</span></button>
      <button class="game-card card-yellow" data-game="wheel"><span class="game-number">03</span><span class="game-icon">🎡</span><strong>Spin the Letter Wheel</strong><small>Discover a letter and match its beginning sound.</small><span class="card-cta">Play game →</span></button>
      <button class="game-card card-green" data-game="missing"><span class="game-number">04</span><span class="game-icon">🧩</span><strong>Guess the Missing Letter</strong><small>Look at the picture and find the first letter.</small><span class="card-cta">Play game →</span></button>
    </div><div class="teacher-banner"><span>✦ TEACHER TIP</span><p>After each game, reinforce learning with letter cards, picture cards, or familiar classroom objects.</p></div></section>`);
  root.querySelector("#menu-home").addEventListener("click", welcome);
  root.querySelectorAll("[data-game]").forEach(b => b.addEventListener("click", () => launchGame(b.dataset.game)));
}

function launchGame(id) {
  audio.stopVoice();
  audio.startMusic(({ pop: "game-01-music", listen: "game-02-music", wheel: "game-03-music", missing: "game-04-music" })[id] || "background-music");
  scoreSnapshot = { correct: 0, skipped: 0 };
  const ctx = {
    root, audio,
    controls: teacherControlsMarkup,
    exit: gameMenu,
    onAnswer: correct => { if (correct) scoreSnapshot.correct++; },
    onSkip: () => { scoreSnapshot.skipped++; },
    bindControls: actions => {
      root.querySelectorAll("[data-action]").forEach(b => b.addEventListener("click", () => {
        const action = b.dataset.action;
        if (action === "repeat") actions.repeat?.();
        if (action === "pause") actions.pause?.();
        if (action === "skip") actions.skip?.();
        if (action === "exit") actions.exit?.();
      }));
    },
    bindFinish: replay => {
      root.querySelector('[data-action="replay"]')?.addEventListener("click", replay);
      root.querySelector('[data-action="menu"]')?.addEventListener("click", gameMenu);
    }
  };
  activeGame = id;
  const modules = { pop: startPopGame, listen: startListenGame, wheel: startWheelGame, missing: startMissingGame };
  modules[id]?.(ctx);
}

function settingsDialog() {
  const modal = document.querySelector("#modal-root");
  modal.innerHTML = `<div class="modal-backdrop"><section class="settings-modal"><button class="modal-close" aria-label="Close">×</button><p class="eyebrow">TEACHER SETTINGS</p><h2>Sound settings</h2>
    <label>Voice volume <input id="voice-volume" type="range" min="0" max="1" step=".05" value="${audio.voiceVolume}"></label>
    <label>Background music <input id="music-volume" type="range" min="0" max="1" step=".05" value="${audio.musicVolume}"></label>
    <label>Sound effects <input id="effects-volume" type="range" min="0" max="1" step=".05" value="${audio.effectsVolume}"></label>
    <label class="check-row"><input id="voice-mute" type="checkbox" ${audio.voiceMuted ? "checked" : ""}> Mute voice recordings</label>
    <label class="check-row"><input id="music-mute" type="checkbox" ${audio.musicMuted ? "checked" : ""}> Mute background music</label>
    <label class="check-row"><input id="effects-mute" type="checkbox" ${audio.effectsMuted ? "checked" : ""}> Mute sound effects</label>
    </section></div>`;
  modal.querySelector(".modal-close").addEventListener("click", () => modal.innerHTML = "");
  modal.querySelector("#voice-volume").addEventListener("input", e => audio.setVoiceVolume(e.target.value));
  modal.querySelector("#music-volume").addEventListener("input", e => audio.setMusicVolume(e.target.value));
  modal.querySelector("#effects-volume").addEventListener("input", e => audio.setEffectsVolume(e.target.value));
  modal.querySelector("#voice-mute").addEventListener("change", e => audio.setVoiceMuted(e.target.checked));
  modal.querySelector("#music-mute").addEventListener("change", e => audio.setMusicMuted(e.target.checked));
  modal.querySelector("#effects-mute").addEventListener("change", e => audio.setEffectsMuted(e.target.checked));
  modal.querySelector(".modal-backdrop").addEventListener("click", e => { if (e.target.classList.contains("modal-backdrop")) modal.innerHTML = ""; });
}

document.querySelector("#brand-home").addEventListener("click", welcome);
document.querySelector("#settings-toggle").addEventListener("click", settingsDialog);
document.querySelector("#music-toggle").addEventListener("click", () => audio.setMusicMuted(!audio.musicMuted));
window.addEventListener("beforeunload", () => audio.stopAll());
welcome();

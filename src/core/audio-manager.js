/**
 * Offline audio manager for LETTERVERSE.
 * Bundled WAV/MP3 files are played locally; no network or remote TTS is used.
 * The supplied starter recordings are clearly identified as synthesized practice
 * cues and should be replaced by approved human recordings for the final client release.
 */
export class AudioManager {
  constructor() {
    this.voice = null;
    this.music = null;
    this.effects = null;
    this.voiceMuted = false;
    this.musicMuted = false;
    this.effectsMuted = false;
    this.voiceVolume = 1;
    this.musicVolume = 0.18;
    this.effectsVolume = 0.55;
    this.pending = new Set();
    this.voiceQueue = [];
    this.voicePlaying = false;
    this.voiceGeneration = 0;
    this.activeVoiceFinish = null;
    this.musicStarted = false;
    this.musicTrack = "background-music";
    this.activeMusicTrack = null;
    this.musicGeneration = 0;
  }

  playVoice(path) {
    if (this.voiceMuted) return Promise.resolve({ status: "muted" });
    return new Promise(resolve => {
      this.voiceQueue.push({ path, resolve, generation: this.voiceGeneration });
      this.#drainVoiceQueue();
    });
  }

  async #drainVoiceQueue() {
    if (this.voicePlaying || this.voiceMuted) return;
    const item = this.voiceQueue.shift();
    if (!item) return;
    this.voicePlaying = true;
    const audio = new Audio(item.path);
    audio.preload = "auto";
    audio.volume = this.voiceVolume;
    this.voice = audio;
    let settled = false;
    const finish = status => {
      if (settled) return;
      settled = true;
      if (this.activeVoiceFinish === finish) this.activeVoiceFinish = null;
      if (item.generation !== this.voiceGeneration) {
        item.resolve({ status: "cancelled", path: item.path });
        return;
      }
      if (this.voice === audio) this.voice = null;
      this.voicePlaying = false;
      item.resolve({ status, path: item.path });
      queueMicrotask(() => this.#drainVoiceQueue());
    };
    this.activeVoiceFinish = finish;
    audio.addEventListener("ended", () => finish("playing"), { once: true });
    audio.addEventListener("error", () => {
      this.pending.add(item.path);
      finish("unavailable");
    }, { once: true });
    try {
      await audio.play();
      if (audio.ended) finish("playing");
    } catch (error) {
      this.pending.add(item.path);
      console.warn(`[LETTERVERSE] Could not play local audio: ${item.path}`, error?.message ?? "");
      finish("unavailable");
    }
  }

  async playPhoneme(letter) {
    const lower = String(letter).toLowerCase();
    return this.playVoice(`assets/audio/letter-sounds/sound-${lower}.wav`);
  }

  async playLetterName(letter) {
    const lower = String(letter).toLowerCase();
    return this.playVoice(`assets/audio/letter-names/name-${lower}.wav`);
  }

  async playInstruction(id) {
    return this.playVoice(`assets/audio/instructions/${id}.wav`);
  }

  async playInstructionAndWait(id) {
    return this.playInstruction(id);
  }

  playCompletionVoice() {
    return this.playVoice("assets/audio/feedback/game-complete.wav");
  }

  playFeedback(id) {
    // Feedback WAVs contain spoken encouragement, so keep them in the same
    // serialized voice channel as instructions, letter names, and phonemes.
    return this.playVoice(`assets/audio/feedback/${id}.wav`);
  }

  async playSoundEffect(id) {
    if (this.effectsMuted) return { status: "muted" };
    this.stopEffects();
    return this.#play(`assets/audio/sound-effects/${id}.wav`, "effects");
  }

  async #play(path, channel) {
    const audio = new Audio(path);
    audio.preload = "auto";
    audio.volume = channel === "music" ? this.musicVolume : channel === "effects" ? this.effectsVolume : this.voiceVolume;
    audio.addEventListener("ended", () => {
      if (this[channel] === audio) this[channel] = null;
    }, { once: true });
    try {
      await audio.play();
      this[channel] = audio;
      return { status: "playing", path };
    } catch (error) {
      this.pending.add(path);
      console.warn(`[LETTERVERSE] Could not play local audio: ${path}`, error?.message ?? "");
      return { status: "unavailable", path };
    }
  }

  async startMusic(track = "background-music") {
    const requestedTrack = String(track || "background-music");
    this.musicTrack = requestedTrack;

    // A new music request always owns the music channel. Stop the previous
    // track synchronously, before starting the next one, to prevent overlap.
    if (this.music && this.activeMusicTrack === requestedTrack && !this.music.paused && !this.musicMuted) {
      return { status: "muted-or-playing", path: `assets/audio/music/${requestedTrack}.wav` };
    }
    const generation = ++this.musicGeneration;
    this.stopMusic(false);
    if (this.musicMuted) return { status: "muted", path: `assets/audio/music/${requestedTrack}.wav` };

    const path = `assets/audio/music/${requestedTrack}.wav`;
    const audio = new Audio(path);
    audio.preload = "auto";
    audio.loop = true;
    audio.volume = this.musicVolume;
    audio.muted = this.musicMuted;
    this.music = audio;
    this.activeMusicTrack = requestedTrack;
    audio.addEventListener("ended", () => {
      if (this.music === audio) this.music = null;
    }, { once: true });
    audio.addEventListener("error", () => {
      this.pending.add(path);
      if (this.music === audio) this.music = null;
    }, { once: true });

    try {
      await audio.play();
      // If another screen requested music while this play() was pending,
      // make sure this stale request cannot keep playing or replace the new one.
      if (generation !== this.musicGeneration || this.music !== audio) {
        audio.pause();
        audio.currentTime = 0;
        return { status: "cancelled", path };
      }
      return { status: "playing", path };
    } catch (error) {
      if (this.music === audio) this.music = null;
      this.pending.add(path);
      console.warn(`[LETTERVERSE] Could not play local audio: ${path}`, error?.message ?? "");
      return { status: "unavailable", path };
    }
  }

  stopMusic(invalidate = true) {
    if (invalidate) this.musicGeneration += 1;
    const current = this.music;
    this.music = null;
    this.activeMusicTrack = null;
    if (current) {
      current.pause();
      try { current.currentTime = 0; } catch { /* ignore media reset errors */ }
    }
  }

  stopVoice() {
    this.voiceGeneration += 1;
    const current = this.voice;
    this.voiceQueue.splice(0).forEach(item => item.resolve({ status: "cancelled", path: item.path }));
    if (this.activeVoiceFinish) this.activeVoiceFinish("cancelled");
    if (current) { current.pause(); current.currentTime = 0; this.voice = null; }
    this.voicePlaying = false;
  }
  stopEffects() {
    if (this.effects) { this.effects.pause(); this.effects.currentTime = 0; this.effects = null; }
  }
  stopAll() {
    this.stopVoice(); this.stopEffects(); this.stopMusic();
  }
  setVoiceMuted(value) { this.voiceMuted = Boolean(value); if (this.voiceMuted) this.stopVoice(); }
  setMusicMuted(value) {
    this.musicMuted = Boolean(value);
    if (this.music) this.music.muted = this.musicMuted;
    if (!this.musicMuted) this.startMusic(this.musicTrack || "background-music");
  }
  setEffectsMuted(value) { this.effectsMuted = Boolean(value); if (this.effectsMuted) this.stopEffects(); }
  setVoiceVolume(value) {
    this.voiceVolume = Math.max(0, Math.min(1, Number(value)));
    if (this.voice) this.voice.volume = this.voiceVolume;
  }
  setMusicVolume(value) {
    this.musicVolume = Math.max(0, Math.min(1, Number(value)));
    if (this.music) this.music.volume = this.musicVolume;
  }
  setEffectsVolume(value) {
    this.effectsVolume = Math.max(0, Math.min(1, Number(value)));
    if (this.effects) this.effects.volume = this.effectsVolume;
  }
  getPendingAssets() { return [...this.pending]; }
}

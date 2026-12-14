"use client";

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playMusicBoxNote(freq: number, delay = 0, duration = 0.32, vol = 0.075) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    // Fundamental warm sine + soft octave shimmer
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.22, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.02);
    osc2.stop(now + duration + 0.02);
  }

  private playFilteredNoise(
    duration = 0.18,
    filterFreq = 1200,
    vol = 0.055,
    type: BiquadFilterType = "bandpass"
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(200, filterFreq * 0.45),
      ctx.currentTime + duration
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + duration + 0.02);
  }

  public tap() {
    this.playMusicBoxNote(587.33, 0, 0.09, 0.05);
  }

  public pinKey() {
    // Soft wooden kalimba click
    this.playMusicBoxNote(659.25, 0, 0.1, 0.055);
  }

  public error() {
    this.playMusicBoxNote(220, 0, 0.14, 0.06);
    this.playMusicBoxNote(196, 0.09, 0.18, 0.05);
  }

  public unlock() {
    // Shimmering major-9th music box arpeggio
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
    chord.forEach((n, i) => this.playMusicBoxNote(n, i * 0.065, 0.42, 0.07));
  }

  public sealCrack() {
    // Crisp wax snap + warm chime
    this.playFilteredNoise(0.11, 1800, 0.08, "highpass");
    this.playMusicBoxNote(440, 0.04, 0.16, 0.05);
  }

  public ribbonPull() {
    // Silk ribbon swoosh + celebratory twinkle
    this.playFilteredNoise(0.28, 1500, 0.065, "bandpass");
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, i) => this.playMusicBoxNote(n, 0.05 + i * 0.055, 0.34, 0.065));
  }

  public sparkle() {
    // High twinkling stardust bells
    const notes = [1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((n, i) => this.playMusicBoxNote(n, i * 0.05, 0.28, 0.045));
  }

  public doorbell() {
    // Warm boutique shop brass doorbell chime (E5 -> C5)
    this.playMusicBoxNote(659.25, 0, 0.45, 0.08);
    this.playMusicBoxNote(523.25, 0.16, 0.65, 0.075);
  }

  public scissorsSnip() {
    // Crisp dual metallic florist scissors snip
    this.playFilteredNoise(0.06, 3200, 0.09, "highpass");
    this.playMusicBoxNote(1850, 0.01, 0.05, 0.04);
    this.playFilteredNoise(0.05, 2600, 0.07, "highpass");
  }

  public paperFold() {
    // Soft kraft wrapping paper fold rustle
    this.playFilteredNoise(0.24, 950, 0.07, "bandpass");
  }

  public midnightBloom() {
    // Magical luminous celesta glissando at 00:00
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((n, i) => this.playMusicBoxNote(n, i * 0.075, 0.55, 0.065));
  }

  public cardFlip() {
    this.playFilteredNoise(0.14, 1400, 0.055, "bandpass");
    this.playMusicBoxNote(587.33, 0.02, 0.1, 0.04);
  }

  public countdownTick() {
    this.playMusicBoxNote(880, 0, 0.12, 0.07);
  }

  public fireworkBoom() {
    // Low thump + shimmering crackle
    this.playFilteredNoise(0.32, 320, 0.1, "lowpass");
    setTimeout(() => {
      this.playFilteredNoise(0.26, 2600, 0.06, "highpass");
      this.sparkle();
    }, 90);
  }
}

export const soundEngine = new SoundEngine();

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

  public playTone(
    freq: number,
    duration = 0.12,
    type: OscillatorType = "sine",
    volume = 0.08
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  }

  public tap() {
    this.playTone(540, 0.07, "triangle", 0.06);
  }

  public pinKey() {
    this.playTone(680, 0.06, "sine", 0.05);
  }

  public error() {
    this.playTone(210, 0.18, "sawtooth", 0.05);
  }

  public unlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.22, "triangle", 0.07), i * 80);
    });
  }

  public sealCrack() {
    this.playTone(320, 0.09, "square", 0.05);
    setTimeout(() => this.playTone(460, 0.14, "triangle", 0.06), 65);
  }

  public ribbonPull() {
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.16, "sine", 0.06), i * 55);
    });
  }

  public sparkle() {
    const notes = [880, 1174.66, 1318.51, 1760];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.24, "sine", 0.05), i * 65);
    });
  }
}

export const soundEngine = new SoundEngine();

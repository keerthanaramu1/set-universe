// Lightweight Web Audio API sound effects & gentle ambient music toggle
// Website stays 100% usable when audio is muted or unavailable.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.musicEnabled = false;
    this.noteIdx = 0;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopMusic();
    }
  }

  tone(freq, duration = 0.14, type = 'sine', gainLevel = 0.08, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.tone(520, 0.07, 'triangle', 0.05);
  }

  correct() {
    this.tone(523.25, 0.13, 'triangle', 0.08, 0);
    this.tone(659.25, 0.14, 'triangle', 0.08, 0.09);
    this.tone(783.99, 0.22, 'sine', 0.09, 0.18);
  }

  wrong() {
    this.tone(300, 0.15, 'sine', 0.06, 0);
    this.tone(245, 0.2, 'sine', 0.06, 0.1);
  }

  treasure() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.tone(n, 0.26, i % 2 === 0 ? 'triangle' : 'sine', 0.075, i * 0.085);
    });
  }

  unlock() {
    this.tone(440, 0.16, 'triangle', 0.07, 0);
    this.tone(554.37, 0.16, 'triangle', 0.07, 0.11);
    this.tone(659.25, 0.18, 'triangle', 0.08, 0.22);
    this.tone(880, 0.35, 'sine', 0.09, 0.33);
  }

  startMusic() {
    if (this.muted || this.musicTimer) return;
    this.musicEnabled = true;
    // Soft magical music-box arpeggio in C major pentatonic
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33];
    this.musicTimer = window.setInterval(() => {
      if (this.muted || !this.musicEnabled) return;
      const freq = scale[this.noteIdx % scale.length];
      this.noteIdx += 1;
      this.tone(freq, 0.55, 'sine', 0.022, 0);
      if (this.noteIdx % 4 === 0) {
        this.tone(freq / 2, 0.9, 'sine', 0.018, 0);
      }
    }, 680);
  }

  stopMusic() {
    this.musicEnabled = false;
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const sound = new SoundEngine();


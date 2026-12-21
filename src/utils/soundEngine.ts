class MagicalSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public isEnabled() {
    return this.enabled;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before user interaction
      });
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    startOffset = 0,
    gainPeak = 0.08,
    type: OscillatorType = 'sine',
    slideTo?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  public playSparkle() {
    this.playTone(1046.5, 0.24, 0, 0.045, 'sine', 1318.5);
    this.playTone(1567.98, 0.28, 0.05, 0.035, 'triangle');
  }

  public playGiftOpen() {
    // Warm celesta major-9th arpeggio
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((n, i) => {
      this.playTone(n, 0.65, i * 0.065, 0.06, 'sine');
    });
  }

  public playStarCatch(step = 0) {
    const scale = [587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    const base = scale[Math.min(step, scale.length - 1)];
    this.playTone(base, 0.45, 0, 0.065, 'sine');
    this.playTone(base * 1.5, 0.5, 0.07, 0.045, 'triangle');
  }

  public playLanternRelease() {
    this.playTone(392.0, 0.9, 0, 0.05, 'sine', 587.33);
    this.playTone(587.33, 1.0, 0.14, 0.035, 'triangle', 783.99);
  }

  public playCandleBlow() {
    this.playTone(620, 0.2, 0, 0.03, 'triangle', 260);
    this.playTone(1320, 0.24, 0.04, 0.025, 'sine', 1560);
  }

  public playBloom() {
    this.playTone(523.25, 0.5, 0, 0.045, 'sine');
    this.playTone(659.25, 0.55, 0.08, 0.045, 'sine');
    this.playTone(1046.5, 0.7, 0.15, 0.04, 'triangle');
  }

  public playChestFanfare() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    chord.forEach((freq, idx) => {
      this.playTone(freq, 1.15, idx * 0.09, 0.065, idx % 2 === 0 ? 'sine' : 'triangle');
    });
  }

  public playFireworkPop() {
    this.playTone(180 + Math.random() * 60, 0.18, 0, 0.045, 'sine', 65);
    this.playTone(1100 + Math.random() * 500, 0.26, 0.03, 0.02, 'triangle', 600);
  }

  public playLevelChime() {
    this.playTone(440, 0.4, 0, 0.045, 'sine');
    this.playTone(554.37, 0.45, 0.07, 0.045, 'sine');
    this.playTone(659.25, 0.6, 0.14, 0.05, 'triangle');
  }
}

export const soundEngine = new MagicalSoundEngine();

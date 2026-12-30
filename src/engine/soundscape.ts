/**
 * Upgraded Procedural Web Audio API Cinema & Spell Synthesizer
 * Strictly muted until user gesture; zero external audio files.
 */

class CinemaSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.boot();
      this.resumeAndFadeIn();
      this.playShutterTick(1.15);
    } else {
      this.fadeOut();
    }
    return this.enabled;
  }

  public forceEnable(): void {
    if (!this.enabled) {
      this.enabled = true;
      this.boot();
      this.resumeAndFadeIn();
    }
  }

  private boot(): void {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Warm cinematic D-minor orchestral sub-bass drone
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 120;
    filter.Q.value = 2.8;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.09;

    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.value = 36.71; // D1

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.value = 55.0; // A1

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 45;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(droneGain);
    droneGain.connect(master);

    oscA.start();
    oscB.start();
    lfo.start();

    this.ctx = ctx;
    this.masterGain = master;
    this.droneFilter = filter;
    this.droneGain = droneGain;
    this.oscA = oscA;
    this.oscB = oscB;
    this.lfo = lfo;
  }

  private resumeAndFadeIn(): void {
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.45, now, 0.35);
  }

  private fadeOut(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0, now, 0.18);
  }

  public modulateByScroll(progress: number): void {
    if (!this.enabled || !this.ctx || !this.droneFilter || !this.droneGain) return;
    const now = this.ctx.currentTime;
    const cutoff = 95 + progress * 200;
    const gain = 0.08 + Math.sin(progress * Math.PI) * 0.05;
    this.droneFilter.frequency.setTargetAtTime(cutoff, now, 0.2);
    this.droneGain.gain.setTargetAtTime(gain, now, 0.2);
  }

  public playShutterTick(pitch = 1): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.045);
    env.gain.setValueAtTime(0.08, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playCinemaBoom(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'sine';
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(320, now);
    filt.frequency.exponentialRampToValueAtTime(55, now + 1.1);

    osc.frequency.setValueAtTime(73.42, now); // D2 horn
    osc.frequency.exponentialRampToValueAtTime(36.71, now + 1.2);
    osc2.frequency.setValueAtTime(98, now);
    osc2.frequency.exponentialRampToValueAtTime(28, now + 1.2);

    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    osc.connect(filt);
    osc2.connect(filt);
    filt.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.4);
    osc2.stop(now + 1.4);
  }

  public playSpell(kind: 'LUX' | 'PORTAL' | 'CHRONO' | 'ASTRAL' | 'NOVA'): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    if (kind === 'NOVA') {
      this.playCinemaBoom();
      return;
    }

    const freqMap = {
      LUX: [587.33, 880, 1174.66],
      PORTAL: [220, 329.63, 440],
      CHRONO: [523.25, 659.25, 987.77],
      ASTRAL: [440, 659.25, 1318.5],
    } as const;

    const notes = freqMap[kind];
    notes.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = kind === 'PORTAL' ? 'sawtooth' : 'triangle';
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = f * 1.6;
      filt.Q.value = 3;

      osc.frequency.setValueAtTime(kind === 'CHRONO' ? f * 1.4 : f, now + idx * 0.05);
      osc.frequency.exponentialRampToValueAtTime(kind === 'CHRONO' ? f * 0.65 : f * 1.06, now + 0.65 + idx * 0.05);

      env.gain.setValueAtTime(0.001, now + idx * 0.05);
      env.gain.linearRampToValueAtTime(0.11, now + 0.04 + idx * 0.05);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 0.8 + idx * 0.05);

      osc.connect(filt);
      filt.connect(env);
      env.connect(this.masterGain);
      osc.start(now + idx * 0.05);
      osc.stop(now + 0.86 + idx * 0.05);
    });
  }

  public playEggChime(rarity: string): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chords: Record<string, number[]> = {
      COMMON: [587.33, 880],
      RARE: [587.33, 739.99, 1174.66],
      EPIC: [523.25, 659.25, 783.99, 1046.5],
      LEGENDARY: [440, 554.37, 659.25, 880, 1318.5],
      MYTHIC: [293.66, 440, 587.33, 880, 1174.66, 1760],
    };
    const freqs = chords[rarity] ?? chords.COMMON;
    freqs.forEach((f, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.06);
      env.gain.setValueAtTime(0.001, now + i * 0.06);
      env.gain.linearRampToValueAtTime(0.12, now + i * 0.06 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.06 + 0.9);
      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.95);
    });
  }

  public dispose(): void {
    try {
      this.oscA?.stop();
      this.oscB?.stop();
      this.lfo?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore teardown errors
    }
    this.ctx = null;
  }
}

export const soundscape = new CinemaSoundscape();

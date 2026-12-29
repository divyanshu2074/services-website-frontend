/**
 * Procedural Web Audio API Cinema Soundscape Engine
 * Strictly muted by default; activates only on explicit user gesture.
 * Zero external audio files required.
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
      this.playShutterTick(1.1);
    } else {
      this.fadeOut();
    }
    return this.enabled;
  }

  private boot(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Warm analog sub-bass drone (D1 + A1 fifth — classic sci-fi cinema score)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 115;
    filter.Q.value = 2.4;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.085;

    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.value = 36.71; // D1

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.value = 55.0; // A1

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 32;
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
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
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
    const cutoff = 95 + progress * 140;
    const gain = 0.07 + Math.sin(progress * Math.PI) * 0.04;
    this.droneFilter.frequency.setTargetAtTime(cutoff, now, 0.25);
    this.droneGain.gain.setTargetAtTime(gain, now, 0.25);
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
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.9);

    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.1);
  }

  public dispose(): void {
    try {
      this.oscA?.stop();
      this.oscB?.stop();
      this.lfo?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore audio teardown errors in restricted contexts
    }
    this.ctx = null;
  }
}

export const soundscape = new CinemaSoundscape();

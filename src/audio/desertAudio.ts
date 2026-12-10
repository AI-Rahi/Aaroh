type SoundListener = (playing: boolean) => void;

const THAR_PENTATONIC_HZ = [220, 261.63, 293.66, 329.63, 392, 440, 523.25];

class DesertAudioEngine {
  private ctx: AudioContext | null = null;
  private masterAmbientGain: GainNode | null = null;
  private windPlaying = false;
  private userMuted = false;
  private chimeTimer: number | null = null;
  private listeners = new Set<SoundListener>();

  private notify(): void {
    this.listeners.forEach((cb) => cb(this.windPlaying));
  }

  public subscribe(cb: SoundListener): () => void {
    this.listeners.add(cb);
    cb(this.windPlaying);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private buildAmbientBed(ctx: AudioContext): void {
    if (this.masterAmbientGain) return;

    this.masterAmbientGain = ctx.createGain();
    this.masterAmbientGain.gain.value = 0.0001;
    this.masterAmbientGain.connect(ctx.destination);

    // 1. Soft breathing desert wind
    const bufferSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.018 * white) / 1.018;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 310;
    filter.Q.value = 0.75;

    const windLayerGain = ctx.createGain();
    windLayerGain.gain.value = 0.52;

    // Slow LFO so desert breeze gently swells and rests
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 110;
    lfo.connect(lfoDepth);
    lfoDepth.connect(filter.frequency);
    lfo.start();

    noise.connect(filter);
    filter.connect(windLayerGain);
    windLayerGain.connect(this.masterAmbientGain);
    noise.start();

    // 2. Warm, ultra-gentle tanpura-inspired fifth drone (A2 + E3)
    const droneA = ctx.createOscillator();
    droneA.type = 'sine';
    droneA.frequency.value = 110;
    const droneAGain = ctx.createGain();
    droneAGain.gain.value = 0.11;
    droneA.connect(droneAGain);
    droneAGain.connect(this.masterAmbientGain);
    droneA.start();

    const droneE = ctx.createOscillator();
    droneE.type = 'sine';
    droneE.frequency.value = 164.81;
    const droneEGain = ctx.createGain();
    droneEGain.gain.value = 0.06;
    droneE.connect(droneEGain);
    droneEGain.connect(this.masterAmbientGain);
    droneE.start();
  }

  private scheduleGentleMelody(): void {
    if (this.chimeTimer !== null) return;
    const tick = () => {
      if (!this.windPlaying || !this.ctx || this.ctx.state !== 'running') {
        this.chimeTimer = null;
        return;
      }
      const freq =
        THAR_PENTATONIC_HZ[Math.floor(Math.random() * THAR_PENTATONIC_HZ.length)];
      this.playWarmAmbientNote(freq);
      const nextDelay = 6500 + Math.random() * 4500;
      this.chimeTimer = window.setTimeout(tick, nextDelay);
    };
    this.chimeTimer = window.setTimeout(tick, 3200);
  }

  private clearMelodyTimer(): void {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  private playWarmAmbientNote(freq: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.windPlaying) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.022, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 4.5);
  }

  public isWindPlaying(): boolean {
    return this.windPlaying;
  }

  public startAmbient(playOpeningBowl = false): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.buildAmbientBed(ctx);

    if (this.windPlaying) return true;
    this.windPlaying = true;

    const now = ctx.currentTime;
    if (this.masterAmbientGain) {
      this.masterAmbientGain.gain.cancelScheduledValues(now);
      this.masterAmbientGain.gain.setValueAtTime(
        Math.max(this.masterAmbientGain.gain.value, 0.0001),
        now
      );
      this.masterAmbientGain.gain.exponentialRampToValueAtTime(0.055, now + 1.4);
    }

    if (playOpeningBowl) {
      this.playSingingBowl();
    }
    this.scheduleGentleMelody();
    this.notify();
    return true;
  }

  public stopAmbient(): void {
    this.windPlaying = false;
    this.clearMelodyTimer();
    if (this.ctx && this.masterAmbientGain) {
      const now = this.ctx.currentTime;
      this.masterAmbientGain.gain.cancelScheduledValues(now);
      this.masterAmbientGain.gain.setValueAtTime(
        Math.max(this.masterAmbientGain.gain.value, 0.0001),
        now
      );
      this.masterAmbientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    }
    this.notify();
  }

  public initAutoLightMusic(): () => void {
    if (typeof window === 'undefined') return () => {};

    let unlocked = false;

    const attemptStart = () => {
      if (unlocked || this.userMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      if (ctx.state === 'running') {
        unlocked = true;
        this.startAmbient(false);
        cleanup();
      } else {
        void ctx.resume().then(() => {
          if (ctx.state === 'running' && !this.userMuted && !unlocked) {
            unlocked = true;
            this.startAmbient(false);
            cleanup();
          }
        });
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', attemptStart);
      window.removeEventListener('keydown', attemptStart);
      window.removeEventListener('touchstart', attemptStart);
    };

    // Try immediately if browser permits autoplay, and arm first-gesture unlock
    attemptStart();
    window.addEventListener('pointerdown', attemptStart, { passive: true });
    window.addEventListener('keydown', attemptStart, { passive: true });
    window.addEventListener('touchstart', attemptStart, { passive: true });

    return cleanup;
  }

  public playSingingBowl(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220, 441.5, 663].forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11 / (index + 1), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 4.3);
    });
  }

  public playKamaichaNote(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [293.66, 349.23, 440, 523.25].forEach((freq, idx) => {
      const t = now + idx * 0.22;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.35);
    });
  }

  public playSoftChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.windPlaying) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  public toggleWindAmbience(): boolean {
    if (this.windPlaying) {
      this.userMuted = true;
      this.stopAmbient();
      return false;
    }
    this.userMuted = false;
    return this.startAmbient(true);
  }
}

export const desertAudio = new DesertAudioEngine();

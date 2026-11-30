import { AudioSegment, AudioSettings } from '../types/game';

export type MusicMood = 'menu' | 'desk' | 'interrogation' | 'forgery' | 'accusation';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private noiseNode: AudioNode | null = null;
  private loopTimer: number | null = null;
  private step = 0;
  private mood: MusicMood = 'menu';
  private settings: AudioSettings = {
    isPlaying: false,
    isMuted: false,
    volume: 0.45,
    sfxEnabled: true,
  };
  private stressLevel = 20;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolume();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSettings(next: AudioSettings) {
    this.settings = { ...next };
    this.applyVolume();
    if (next.isPlaying && !next.isMuted) {
      this.startLoop();
    } else if (!next.isPlaying) {
      this.stopLoop();
    }
  }

  public setMood(nextMood: MusicMood, stress = 20) {
    this.mood = nextMood;
    this.stressLevel = stress;
  }

  public startAfterGesture() {
    this.ensureContext();
    this.settings.isPlaying = true;
    this.applyVolume();
    this.startLoop();
  }

  private applyVolume() {
    if (!this.ctx || !this.masterGain || !this.musicGain) return;
    const effective = this.settings.isMuted ? 0 : this.settings.volume;
    this.masterGain.gain.setTargetAtTime(effective, this.ctx.currentTime, 0.08);
    this.musicGain.gain.setTargetAtTime(
      this.settings.isPlaying ? 0.5 : 0,
      this.ctx.currentTime,
      0.15
    );
  }

  private startVinylRainBed() {
    if (!this.ctx || !this.musicGain || this.noiseNode) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      const crackle = Math.random() > 0.9993 ? (Math.random() - 0.5) * 0.35 : 0;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.015 + crackle;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1150;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.22;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    source.start();
    this.noiseNode = source;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    gainVal: number,
    attack = 0.04,
    cutoff = 1400
  ) {
    if (!this.ctx || !this.musicGain || !this.settings.isPlaying || this.settings.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private startLoop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.startVinylRainBed();
    if (this.loopTimer !== null) return;

    const tick = () => {
      if (!this.settings.isPlaying || this.settings.isMuted) return;

      // D minor / Dorian noir harmonic palettes
      const menuProgression = [
        [146.83, 220.0, 261.63, 329.63], // Dm9
        [130.81, 196.0, 246.94, 293.66], // Cmaj7/9
        [116.54, 174.61, 220.0, 261.63], // Bbmaj7
        [110.0, 164.81, 207.65, 261.63], // A7sus/alt
      ];

      const deskProgression = [
        [146.83, 174.61, 220.0, 261.63],
        [123.47, 174.61, 220.0, 293.66],
        [130.81, 196.0, 233.08, 293.66],
        [110.0, 164.81, 220.0, 277.18],
      ];

      const bar = Math.floor(this.step / 4) % 4;
      const beat = this.step % 4;

      if (this.mood === 'menu') {
        const chord = menuProgression[bar];
        if (beat === 0) {
          this.playTone(chord[0] * 0.5, 2.8, 'triangle', 0.14, 0.08, 700);
        }
        this.playTone(chord[beat], 1.4, 'sine', 0.075, 0.03, 1200);
      } else if (this.mood === 'desk') {
        const chord = deskProgression[bar];
        if (beat === 0) {
          this.playTone(chord[0] * 0.5, 2.2, 'triangle', 0.13, 0.05, 650);
          this.playTone(chord[1], 1.8, 'sine', 0.05, 0.1, 900);
        }
        if (beat === 2) {
          this.playTone(chord[2], 1.2, 'sine', 0.045, 0.04, 1100);
        }
        if (beat === 3 && bar % 2 === 1) {
          this.playTone(chord[3], 1.1, 'sine', 0.04, 0.03, 1250);
        }
      } else if (this.mood === 'interrogation') {
        const droneFreq = this.stressLevel > 65 ? 73.42 : 65.41;
        if (beat === 0) {
          this.playTone(droneFreq, 2.6, 'sawtooth', 0.055, 0.25, 260);
        }
        if (beat === 1 || (this.stressLevel > 60 && beat === 3)) {
          const high = this.stressLevel > 65 ? 466.16 : 440.0;
          this.playTone(high, 0.9, 'sine', 0.04, 0.015, 1600);
        }
      } else if (this.mood === 'forgery') {
        // Subtle mechanical clockwork tick
        this.playTone(beat % 2 === 0 ? 880 : 660, 0.05, 'triangle', 0.035, 0.002, 1800);
        if (beat === 0) {
          this.playTone(110, 2.0, 'sine', 0.08, 0.12, 480);
        }
      } else if (this.mood === 'accusation') {
        const chord = deskProgression[bar];
        if (beat === 0) {
          this.playTone(chord[0] * 0.5, 2.5, 'sawtooth', 0.075, 0.2, 360);
          this.playTone(chord[1], 2.0, 'triangle', 0.06, 0.12, 950);
        }
        this.playTone(chord[beat] * 1.5, 1.0, 'sine', 0.045, 0.03, 1400);
      }

      this.step = (this.step + 1) % 16;
    };

    tick();
    this.loopTimer = window.setInterval(tick, 680);
  }

  private stopLoop() {
    if (this.loopTimer !== null) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public playSfx(
    kind: 'paper' | 'pin' | 'string' | 'stamp' | 'discovery' | 'click' | 'splice'
  ) {
    if (!this.settings.sfxEnabled || this.settings.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    if (kind === 'discovery') {
      [293.66, 349.23, 440.0, 554.37].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.001, now + idx * 0.08);
        g.gain.linearRampToValueAtTime(0.11, now + idx * 0.08 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.4);
        osc.connect(g);
        g.connect(this.masterGain!);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.45);
      });
      return;
    }

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    if (kind === 'pin') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.07);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (kind === 'string') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.14);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (kind === 'stamp') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
      g.gain.setValueAtTime(0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'splice') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.04);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(kind === 'paper' ? 320 : 620, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.05);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  // Synthesizes realistic atmospheric tape playback for the Courtyard Audio Studio
  public playAudioTapeSequence(
    segments: AudioSegment[],
    onProgress: (segIndex: number | null) => void
  ): () => void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || segments.length === 0) {
      onProgress(null);
      return () => {};
    }

    let cancelled = false;
    const timers: number[] = [];
    const activeNodes: AudioNode[] = [];

    let offsetMs = 0;
    segments.forEach((seg, idx) => {
      const startTimer = window.setTimeout(() => {
        if (cancelled) return;
        onProgress(idx);

        const now = ctx.currentTime;
        const dur = Math.min(2.2, seg.durationSec * 0.65);

        // Tape hiss burst + subtle voice/event formant tone
        const osc = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = seg.id === 'seg_latch' ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(seg.freqBase, now);
        if (seg.id === 'seg_gasp') {
          osc.frequency.exponentialRampToValueAtTime(seg.freqBase * 1.45, now + 0.25);
          osc.frequency.exponentialRampToValueAtTime(seg.freqBase * 0.75, now + dur);
        }

        mod.frequency.value = seg.id === 'seg_whisper' ? 7 : 3;
        modGain.gain.value = 12;
        mod.connect(modGain);
        modGain.connect(osc.frequency);

        filter.type = 'bandpass';
        filter.frequency.value = seg.id === 'seg_rain' ? 600 : 1050;
        filter.Q.value = 1.8;

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now);
        mod.start(now);
        osc.stop(now + dur + 0.04);
        mod.stop(now + dur + 0.04);
        activeNodes.push(osc, mod);
      }, offsetMs);

      timers.push(startTimer);
      offsetMs += Math.round(Math.min(2.2, seg.durationSec * 0.65) * 1000) + 120;
    });

    const endTimer = window.setTimeout(() => {
      if (!cancelled) onProgress(null);
    }, offsetMs + 80);
    timers.push(endTimer);

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      onProgress(null);
    };
  }
}

export const soundEngine = new SoundEngine();

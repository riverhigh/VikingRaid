export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;
  public volume = 0.85;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended' && !this.muted) {
      this.ctx.resume().catch(() => {});
    }
    this.syncGain();
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    this.syncGain();
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    this.syncGain();
  }

  private syncGain(): void {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  private get out(): AudioNode {
    return this.masterGain ?? this.ctx!.destination;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private ready(): AudioContext | null {
    if (this.muted || this.volume <= 0.001 || !this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  public playSwordSwing(heavy = false): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(heavy ? 320 : 680, now);
    filter.frequency.exponentialRampToValueAtTime(heavy ? 120 : 260, now + (heavy ? 0.24 : 0.14));
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(heavy ? 0.22 : 0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.26 : 0.16));
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.3);
  }

  public playHit(heavy = false): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = heavy ? 'triangle' : 'sawtooth';
    osc.frequency.setValueAtTime(heavy ? 160 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + (heavy ? 0.18 : 0.1));
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(heavy ? 0.24 : 0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.2 : 0.12));
    osc.connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  public playShieldBlock(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.09);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 3;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(filter).connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playShieldBreak(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + 0.28);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.32);
    this.playHit(true);
  }

  public playBowShot(power = 0.7): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const p = Math.max(0.25, Math.min(1, power));
    // String twang fundamental + bright harmonic rebound
    const twang = ctx.createOscillator();
    twang.type = 'triangle';
    twang.frequency.setValueAtTime(165 + p * 85, now);
    twang.frequency.exponentialRampToValueAtTime(78 + p * 22, now + 0.16);
    const twangGain = ctx.createGain();
    twangGain.gain.setValueAtTime(0.001, now);
    twangGain.gain.linearRampToValueAtTime(0.14 + p * 0.1, now + 0.006);
    twangGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    twang.connect(twangGain).connect(this.out);
    twang.start(now);
    twang.stop(now + 0.24);

    // Subtle secondary string zing
    const overtone = ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(520 + p * 260, now);
    overtone.frequency.exponentialRampToValueAtTime(220, now + 0.09);
    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.05 + p * 0.04, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    overtone.connect(overGain).connect(this.out);
    overtone.start(now);
    overtone.stop(now + 0.12);

    // Crisp arrow fletching whoosh past the ear
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600 + p * 900, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      filter.Q.value = 1.8;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.09 + p * 0.08, now + 0.018);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      src.connect(filter).connect(nGain).connect(this.out);
      src.start(now);
      src.stop(now + 0.18);
    }
  }

  public playCoin(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [988, 1318];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.065);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + idx * 0.065);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.065 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.22);
      osc.connect(gain).connect(this.out);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.25);
    });
  }

  public playWarHorn(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(110, now);
    osc1.frequency.linearRampToValueAtTime(146.8, now + 0.18);
    osc2.frequency.setValueAtTime(164.8, now);
    osc2.frequency.linearRampToValueAtTime(220, now + 0.18);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.linearRampToValueAtTime(720, now + 0.2);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.72);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.14);
    gain.gain.setValueAtTime(0.13, now + 0.42);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(this.out);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.8);
    osc2.stop(now + 0.8);
  }

  public playVictoryFanfare(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      const t = now + idx * 0.1;
      osc.frequency.setValueAtTime(f, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
      osc.connect(gain).connect(this.out);
      osc.start(t);
      osc.stop(t + 0.55);
    });
  }

  public playSplash(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(850, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.25);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.3);
  }

  public playRamCrash(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(90, now + 0.38);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.44);
    this.playHit(true);
  }

  public playBellows(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + 0.12);
    filter.frequency.exponentialRampToValueAtTime(190, now + 0.34);
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.38);
  }

  public playAnvilHit(perfect = false): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const base = perfect ? 1040 : 820;
    const freqs = perfect ? [base, base * 1.498, base * 2.12] : [base, base * 1.38];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + (perfect ? 0.38 : 0.2));
      const gain = ctx.createGain();
      const peak = idx === 0 ? (perfect ? 0.2 : 0.13) : 0.07;
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (perfect ? 0.42 : 0.22));
      osc.connect(gain).connect(this.out);
      osc.start(now);
      osc.stop(now + (perfect ? 0.45 : 0.24));
    });
  }

  public playQuenchSizzle(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.72);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.8);
  }

  public playMineRock(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.09);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 680;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(filter).connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playParry(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [1180, 1770, 2650];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.94, now + 0.34);
      const gain = ctx.createGain();
      const peak = idx === 0 ? 0.24 : 0.11;
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain).connect(this.out);
      osc.start(now);
      osc.stop(now + 0.4);
    });
    this.playShieldBlock();
  }

  public playBowDraw(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Wooden stave creak
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(76, now);
    osc.frequency.linearRampToValueAtTime(128, now + 0.34);
    const lpf = ctx.createBiquadFilter();
    lpf.type = 'bandpass';
    lpf.frequency.setValueAtTime(420, now);
    lpf.frequency.linearRampToValueAtTime(760, now + 0.32);
    lpf.Q.value = 3.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.048, now + 0.09);
    gain.gain.linearRampToValueAtTime(0.036, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(lpf).connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.4);

    // Subtle sinew string tension scrape
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(900, now);
      bp.frequency.linearRampToValueAtTime(1550, now + 0.3);
      bp.Q.value = 2.6;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.025, now + 0.12);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      src.connect(bp).connect(nGain).connect(this.out);
      src.start(now);
      src.stop(now + 0.36);
    }
  }

  public playBowNock(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.045);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playArrowStick(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.065);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playHeadshot(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(1140, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.24);
    this.playHit(true);
  }

  public playRelicOmen(relicId: string): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (relicId === 'mjolnir') {
      // Rolling thunderclap + sky snap
      if (this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(920, now);
        filter.frequency.exponentialRampToValueAtTime(110, now + 1.4);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.36, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
        src.connect(filter).connect(gain).connect(this.out);
        src.start(now);
        src.stop(now + 1.7);
      }
    } else if (relicId === 'gungnir') {
      // Deep war-horn blast
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(104, now + 1.5);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);
      osc.connect(filter).connect(gain).connect(this.out);
      osc.start(now);
      osc.stop(now + 1.8);
    } else if (relicId === 'sumarbrander') {
      // Golden solar chord
      for (const freq of [293.66, 369.99, 440, 587.33]) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
        osc.connect(gain).connect(this.out);
        osc.start(now);
        osc.stop(now + 2.0);
      }
    } else if (relicId === 'hofund') {
      // Resonant watchman's horn + shimmering fifth
      for (const freq of [196, 293.66, 587.33]) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.75);
        osc.connect(gain).connect(this.out);
        osc.start(now);
        osc.stop(now + 1.85);
      }
    } else if (relicId === 'laevateinn') {
      // Low volcanic rumble + cinder crack
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(68, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 1.45);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 180;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
      osc.connect(filter).connect(gain).connect(this.out);
      osc.start(now);
      osc.stop(now + 1.7);
    } else if (relicId === 'bow_of_ullr' && this.noiseBuffer) {
      // Crisp icy northern wind sweep
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 0.8);
      filter.frequency.exponentialRampToValueAtTime(520, now + 1.7);
      filter.Q.value = 3.2;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
      src.connect(filter).connect(gain).connect(this.out);
      src.start(now);
      src.stop(now + 1.9);
    }
  }

  public playEagleCry(): void {
    const ctx = this.ready();
    if (!ctx || !this.out) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(2480, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.85);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1950, now);
    filter.Q.value = 4.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
    osc.connect(filter).connect(gain).connect(this.out);
    osc.start(now);
    osc.stop(now + 0.96);
  }

  public playWingbeat(): void {
    const ctx = this.ready();
    if (!ctx || !this.out || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + 0.28);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    src.connect(filter).connect(gain).connect(this.out);
    src.start(now);
    src.stop(now + 0.38);
  }

  public playShrineChime(): void {
    const ctx = this.ready();
    if (!ctx || !this.out) return;
    const now = ctx.currentTime;
    for (const [freq, delay] of [[392, 0], [587.33, 0.14], [783.99, 0.28]] as [number, number][]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(0.14, now + delay + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 1.5);
      osc.connect(gain).connect(this.out);
      osc.start(now + delay);
      osc.stop(now + delay + 1.6);
    }
  }
}

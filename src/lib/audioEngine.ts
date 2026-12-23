// Procedural Web Audio API synthesizer + DSP chain for the Krystra Sound Studio.
// Zero external copyrighted audio files — runs 100% locally in the browser.

export const EQ_FREQUENCIES = [60, 150, 400, 1000, 2500, 6000, 14000];

export type ReverbRoom = 'small' | 'medium' | 'concert';

interface StudioParams {
  eightDEnabled: boolean;
  rotationSpeed: number; // Hz (0.05 - 0.4)
  spatialDepth: number; // 0 - 100
  reverbMix: number; // 0 - 100
  reverbRoom: ReverbRoom;
  eqBands: number[]; // dB (-10 to +10), length 7
  balance: number; // -1 to +1
  manualAngle: number | null; // radians if dragging radar
}

const CHORD_PROGRESSION = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

const ARP_NOTES = [
  [523.25, 659.25, 587.33, 440.0],
  [493.88, 587.33, 523.25, 392.0],
  [440.0, 523.25, 659.25, 523.25],
  [392.0, 493.88, 587.33, 659.25],
];

function createImpulseBuffer(ctx: AudioContext, durationSec: number, decay: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env * 0.5;
    }
  }
  return buffer;
}

class KrystraAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private eightDPanner: StereoPannerNode | null = null;
  private balancePanner: StereoPannerNode | null = null;
  private spatialFilter: BiquadFilterNode | null = null;
  private eqFilters: BiquadFilterNode[] = [];
  private analyser: AnalyserNode | null = null;
  private sourceBus: GainNode | null = null;
  private seqTimer: number | null = null;
  private isPlaying = false;
  private stepIndex = 0;
  private currentRoom: ReverbRoom = 'medium';
  private params: StudioParams = {
    eightDEnabled: true,
    rotationSpeed: 0.15,
    spatialDepth: 85,
    reverbMix: 40,
    reverbRoom: 'medium',
    eqBands: [5, 3, -1, 0, 1, 3, 4],
    balance: 0,
    manualAngle: null,
  };

  private ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const sourceBus = ctx.createGain();
    sourceBus.gain.value = 0.65;

    // 7-band EQ chain matching Krystra Music
    const filters = EQ_FREQUENCIES.map((freq, idx) => {
      const f = ctx.createBiquadFilter();
      if (idx === 0) f.type = 'lowshelf';
      else if (idx === EQ_FREQUENCIES.length - 1) f.type = 'highshelf';
      else {
        f.type = 'peaking';
        f.Q.value = 1.2;
      }
      f.frequency.value = freq;
      f.gain.value = this.params.eqBands[idx] ?? 0;
      return f;
    });

    for (let i = 0; i < filters.length - 1; i++) {
      filters[i].connect(filters[i + 1]);
    }

    // Subtle spatial depth lowpass filter (mimics front/back acoustic shadow)
    const spatialFilter = ctx.createBiquadFilter();
    spatialFilter.type = 'lowpass';
    spatialFilter.frequency.value = 14000;
    spatialFilter.Q.value = 0.5;

    const eightDPanner = ctx.createStereoPanner();
    eightDPanner.pan.value = 0;

    const balancePanner = ctx.createStereoPanner();
    balancePanner.pan.value = this.params.balance;

    // Parallel reverb bus
    const dryGain = ctx.createGain();
    const wetGain = ctx.createGain();
    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulseBuffer(ctx, 2.2, 2.8);

    // Safety limiter so aggressive EQ boosts never clip
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -10;
    compressor.knee.value = 12;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    // Wire graph: sourceBus -> EQ -> spatialFilter -> 8D panner -> balance panner -> dry/wet -> compressor -> master -> analyser -> out
    sourceBus.connect(filters[0]);
    filters[filters.length - 1].connect(spatialFilter);
    spatialFilter.connect(eightDPanner);
    eightDPanner.connect(balancePanner);

    balancePanner.connect(dryGain);
    balancePanner.connect(convolver);
    convolver.connect(wetGain);

    dryGain.connect(compressor);
    wetGain.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    this.ctx = ctx;
    this.sourceBus = sourceBus;
    this.eqFilters = filters;
    this.spatialFilter = spatialFilter;
    this.eightDPanner = eightDPanner;
    this.balancePanner = balancePanner;
    this.dryGain = dryGain;
    this.wetGain = wetGain;
    this.convolver = convolver;
    this.masterGain = masterGain;
    this.analyser = analyser;

    this.applyReverbMix();
    return ctx;
  }

  private applyReverbMix() {
    if (!this.ctx || !this.dryGain || !this.wetGain) return;
    const wet = (this.params.reverbMix / 100) * 0.72;
    const dry = 1 - wet * 0.35;
    const now = this.ctx.currentTime;
    this.wetGain.gain.setTargetAtTime(wet, now, 0.06);
    this.dryGain.gain.setTargetAtTime(dry, now, 0.06);
  }

  private playChordStep() {
    if (!this.ctx || !this.sourceBus || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const barIdx = Math.floor(this.stepIndex / 4) % CHORD_PROGRESSION.length;
    const beatInBar = this.stepIndex % 4;
    const chord = CHORD_PROGRESSION[barIdx];
    const arp = ARP_NOTES[barIdx];

    // Warm dream-pop pad triggered on beat 0
    if (beatInBar === 0) {
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const padFilter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((idx - 1.5) * 4.5, now);

        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(1600, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.065, now + 0.55);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 3.45);

        osc.connect(padFilter);
        padFilter.connect(gain);
        gain.connect(this.sourceBus!);
        osc.start(now);
        osc.stop(now + 3.55);
      });

      // Soft pulsing sub bass
      const bass = ctx.createOscillator();
      const bGain = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(chord[0] / 2, now);
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.18, now + 0.09);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 2.9);
      bass.connect(bGain);
      bGain.connect(this.sourceBus);
      bass.start(now);
      bass.stop(now + 3.0);
    }

    // Delicate bell pluck on every beat so stereo 8D panning feels crisp and obvious
    const noteFreq = arp[beatInBar];
    const pluck = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const pGain = ctx.createGain();
    pluck.type = 'triangle';
    pluck.frequency.setValueAtTime(noteFreq, now);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(noteFreq * 2, now);

    const oGain = ctx.createGain();
    oGain.gain.value = 0.22;

    pGain.gain.setValueAtTime(0.0001, now);
    pGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    pGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.92);

    pluck.connect(pGain);
    overtone.connect(oGain);
    oGain.connect(pGain);
    pGain.connect(this.sourceBus);
    pluck.start(now);
    overtone.start(now);
    pluck.stop(now + 0.98);
    overtone.stop(now + 0.98);

    this.stepIndex++;
  }

  public async start() {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setTargetAtTime(0.55, now, 0.08);
    this.playChordStep();
    this.seqTimer = window.setInterval(() => this.playChordStep(), 760);
  }

  public stop() {
    this.isPlaying = false;
    if (this.seqTimer !== null) {
      window.clearInterval(this.seqTimer);
      this.seqTimer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    }
  }

  public updateParams(partial: Partial<StudioParams>) {
    this.params = { ...this.params, ...partial };
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    if (partial.eqBands) {
      partial.eqBands.forEach((db, i) => {
        this.eqFilters[i]?.gain.setTargetAtTime(db, now, 0.03);
      });
    }
    if (partial.balance !== undefined && this.balancePanner) {
      this.balancePanner.pan.setTargetAtTime(partial.balance, now, 0.03);
    }
    if (partial.reverbRoom && partial.reverbRoom !== this.currentRoom && this.convolver) {
      this.currentRoom = partial.reverbRoom;
      const spec =
        partial.reverbRoom === 'small'
          ? { dur: 1.1, decay: 3.4 }
          : partial.reverbRoom === 'concert'
            ? { dur: 3.4, decay: 2.1 }
            : { dur: 2.2, decay: 2.8 };
      this.convolver.buffer = createImpulseBuffer(this.ctx, spec.dur, spec.decay);
    }
    if (partial.reverbMix !== undefined) {
      this.applyReverbMix();
    }
  }

  public setAngle(angleRad: number) {
    if (!this.ctx || !this.eightDPanner || !this.spatialFilter) return;
    const now = this.ctx.currentTime;
    if (!this.params.eightDEnabled) {
      this.eightDPanner.pan.setTargetAtTime(0, now, 0.05);
      this.spatialFilter.frequency.setTargetAtTime(16000, now, 0.05);
      return;
    }
    const depth = this.params.spatialDepth / 100;
    const pan = Math.cos(angleRad) * depth;
    // Behind head (sin > 0) rolls off highs gently to suggest rear space
    const rearFactor = (Math.sin(angleRad) + 1) * 0.5;
    const cutoff = 16000 - rearFactor * depth * 9500;
    this.eightDPanner.pan.setTargetAtTime(pan, now, 0.03);
    this.spatialFilter.frequency.setTargetAtTime(Math.max(3200, cutoff), now, 0.04);
  }

  public getEnergy(): number {
    if (!this.analyser || !this.isPlaying) return 0;
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i];
    return sum / (data.length * 255);
  }

  public getFrequencyBins(): number[] {
    if (!this.analyser || !this.isPlaying) return [0, 0, 0, 0, 0, 0, 0];
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const idxs = [1, 3, 6, 12, 22, 36, 52];
    return idxs.map((idx) => (data[Math.min(idx, data.length - 1)] || 0) / 255);
  }
}

export const audioEngine = new KrystraAudioEngine();

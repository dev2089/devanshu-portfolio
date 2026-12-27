import type { FreqMode } from "@/data/portfolio";

type StateListener = (playing: boolean) => void;

class DualTrackAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filmGain: GainNode | null = null;
  private freqGain: GainNode | null = null;
  private subGain: GainNode | null = null;
  private freqOsc: OscillatorNode | null = null;
  private freqHarmonic: OscillatorNode | null = null;
  private padOscs: OscillatorNode[] = [];
  private padVoiceGains: GainNode[] = [];
  private padFilter: BiquadFilterNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private freqHz: FreqMode = 528;
  private step = 0;
  private lastBeatTime = 0;
  private generation = 0;
  private listeners = new Set<StateListener>();

  private readonly chords: number[][] = [
    [130.81, 196.0, 246.94, 329.63],
    [110.0, 164.81, 220.0, 293.66],
    [146.83, 220.0, 261.63, 349.23],
    [98.0, 146.83, 196.0, 293.66],
  ];

  public onStateChange(cb: StateListener): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emitState(playing: boolean) {
    this.listeners.forEach((cb) => {
      try {
        cb(playing);
      } catch {
        // Ignore listener errors
      }
    });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (this.ctx && this.ctx.state === "closed") {
        this.ctx = null;
      }
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();
        ctx.addEventListener("statechange", () => {
          if (this.isPlaying && ctx.state !== "running") {
            this.stop();
          }
        });
        this.ctx = ctx;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public async start(freq: FreqMode = this.freqHz): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.freqHz = freq;

    const startGen = ++this.generation;

    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (this.generation !== startGen) return false;
    if (ctx.state !== "running") return false;
    if (this.isPlaying) return true;

    try {
      const now = ctx.currentTime;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 1.1);
      this.masterGain.connect(ctx.destination);

      this.filmGain = ctx.createGain();
      this.filmGain.gain.setValueAtTime(0.58, now);

      this.padFilter = ctx.createBiquadFilter();
      this.padFilter.type = "lowpass";
      this.padFilter.frequency.setValueAtTime(760, now);
      this.padFilter.Q.setValueAtTime(0.9, now);

      this.padFilter.connect(this.filmGain);
      this.filmGain.connect(this.masterGain);

      this.padOscs = [];
      this.padVoiceGains = [];
      this.chords[0].forEach((hz, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(hz, now);
        osc.detune.setValueAtTime((idx - 1.5) * 4.5, now);

        const voiceGain = ctx.createGain();
        voiceGain.gain.setValueAtTime(idx === 0 ? 0.28 : 0.16, now);

        osc.connect(voiceGain);
        voiceGain.connect(this.padFilter!);
        osc.start(now);
        this.padOscs.push(osc);
        this.padVoiceGains.push(voiceGain);
      });

      this.freqGain = ctx.createGain();
      this.freqGain.gain.setValueAtTime(0.11, now);
      this.freqGain.connect(this.masterGain);

      this.freqOsc = ctx.createOscillator();
      this.freqOsc.type = "sine";
      this.freqOsc.frequency.setValueAtTime(this.freqHz, now);
      this.freqOsc.connect(this.freqGain);
      this.freqOsc.start(now);

      this.subGain = ctx.createGain();
      this.subGain.gain.setValueAtTime(0.06, now);
      this.subGain.connect(this.masterGain);

      this.freqHarmonic = ctx.createOscillator();
      this.freqHarmonic.type = "sine";
      this.freqHarmonic.frequency.setValueAtTime(this.freqHz * 0.5, now);
      this.freqHarmonic.connect(this.subGain);
      this.freqHarmonic.start(now);

      this.isPlaying = true;
      this.step = 0;
      this.lastBeatTime = performance.now();
      this.emitState(true);

      this.triggerBeat();
      this.schedulerId = window.setInterval(() => {
        if (this.generation !== startGen) return;
        this.triggerBeat();
      }, 900);

      return true;
    } catch {
      this.stop();
      return false;
    }
  }

  private triggerBeat() {
    if (!this.ctx || !this.isPlaying || this.ctx.state !== "running") return;
    if (typeof document !== "undefined" && document.hidden) return;

    const now = this.ctx.currentTime;
    this.lastBeatTime = performance.now();

    if (this.step % 4 === 0) {
      const chord = this.chords[(this.step / 4) % this.chords.length];
      this.padOscs.forEach((osc, i) => {
        osc.frequency.exponentialRampToValueAtTime(chord[i], now + 0.65);
      });
    }

    if (this.freqGain) {
      const accent = this.step % 4 === 0 ? 0.165 : this.step % 2 === 0 ? 0.13 : 0.095;
      this.freqGain.gain.cancelScheduledValues(now);
      this.freqGain.gain.setTargetAtTime(accent, now, 0.12);
      this.freqGain.gain.setTargetAtTime(0.085, now + 0.35, 0.22);
    }

    if (this.padFilter) {
      const targetCut = this.step % 4 === 0 ? 1120 : 780;
      this.padFilter.frequency.setTargetAtTime(targetCut, now, 0.18);
      this.padFilter.frequency.setTargetAtTime(680, now + 0.45, 0.28);
    }

    if (this.step % 2 === 0 && this.masterGain) {
      try {
        const chord = this.chords[Math.floor(this.step / 4) % this.chords.length];
        const noteHz = chord[(this.step / 2) % chord.length] * 2;
        const pluck = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        pluck.type = "sine";
        pluck.frequency.setValueAtTime(noteHz, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.06, now + 0.03);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
        pluck.connect(env);
        env.connect(this.masterGain);
        pluck.start(now);
        pluck.stop(now + 0.78);
        pluck.onended = () => {
          try {
            pluck.disconnect();
            env.disconnect();
          } catch {
            // Ignore
          }
        };
      } catch {
        // Ignore
      }
    }

    this.step += 1;
  }

  public setFrequency(freq: FreqMode) {
    this.freqHz = freq;
    if (!this.ctx || !this.isPlaying || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    try {
      this.freqOsc?.frequency.exponentialRampToValueAtTime(freq, now + 0.35);
      this.freqHarmonic?.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.35);
    } catch {
      // Ignore
    }
  }

  public stop() {
    const wasPlaying = this.isPlaying;
    const stopGen = ++this.generation;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    const oldOscs = [...this.padOscs, this.freqOsc, this.freqHarmonic];
    const oldNodes: (AudioNode | null)[] = [
      ...this.padVoiceGains,
      this.padFilter,
      this.filmGain,
      this.freqGain,
      this.subGain,
      this.masterGain,
    ];

    if (this.ctx && this.masterGain && this.isPlaying) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(
          Math.max(this.masterGain.gain.value, 0.0001),
          now
        );
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      } catch {
        // Ignore
      }
      window.setTimeout(() => {
        if (this.generation !== stopGen) return;
        oldOscs.forEach((o) => {
          try {
            o?.stop();
            o?.disconnect();
          } catch {
            // ignore
          }
        });
        oldNodes.forEach((n) => {
          try {
            n?.disconnect();
          } catch {
            // ignore
          }
        });
      }, 260);
    } else {
      oldNodes.forEach((n) => {
        try {
          n?.disconnect();
        } catch {
          // ignore
        }
      });
    }

    this.padOscs = [];
    this.padVoiceGains = [];
    this.freqOsc = null;
    this.freqHarmonic = null;
    this.masterGain = null;
    this.filmGain = null;
    this.freqGain = null;
    this.subGain = null;
    this.padFilter = null;
    this.isPlaying = false;
    if (wasPlaying) this.emitState(false);
  }

  public getPulse(): number {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== "running") return 0;
    const elapsed = (performance.now() - this.lastBeatTime) / 900;
    const phase = Math.max(0, Math.min(1, elapsed));
    return Math.sin(phase * Math.PI) * 0.85 + 0.15;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const audioEngine = new DualTrackAudioEngine();

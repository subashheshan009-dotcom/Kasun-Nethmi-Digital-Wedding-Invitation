/**
 * Gentle client-side ambient wedding harp/music-box synthesizer using Web Audio API.
 * Plays soft romantic arpeggios without relying on external audio files.
 */
class AmbientWeddingPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private playing = false;
  private step = 0;

  // Warm F Major 9 -> Dm9 -> Bbmaj7 -> Csus4/C romantic harp progression (Hz)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0, 523.25], // Fmaj9
    [146.83, 220.0, 261.63, 329.63, 349.23, 440.0], // Dm9
    [233.08, 293.66, 349.23, 440.0, 523.25, 587.33], // Bbmaj9
    [196.0, 261.63, 329.63, 392.0, 440.0, 523.25], // C6 / Cadd9
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.001;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playNote(freq: number, time: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, time);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.09;

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.masterGain);

    osc.start(time);
    overtone.start(time);
    osc.stop(time + duration + 0.05);
    overtone.stop(time + duration + 0.05);
  }

  private tick() {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime + 0.05;
    const chordIndex = Math.floor(this.step / 8) % this.chords.length;
    const noteInBar = this.step % 8;
    const chord = this.chords[chordIndex];

    // Gentle rolling arpeggio pattern
    const pattern = [0, 1, 2, 4, 3, 2, 5, 3];
    const freq = chord[pattern[noteInBar]];
    this.playNote(freq, now, 3.2, noteInBar === 0 ? 0.14 : 0.085);

    // Soft bass resonance on beat 1
    if (noteInBar === 0) {
      this.playNote(chord[0] / 2, now, 4.4, 0.1);
    }

    this.step += 1;
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public async play(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.playing = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 0.6);

    this.tick();
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
    }
    this.intervalId = window.setInterval(() => this.tick(), 620);
    return true;
  }

  public pause(): void {
    this.playing = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }
}

export const ambientWeddingPlayer = new AmbientWeddingPlayer();

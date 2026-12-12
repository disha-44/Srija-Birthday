/**
 * Gentle Web Audio API Bengali-inspired instrumental melody (Raga Bhupali pentatonic
 * santoor/flute-like chimes) used automatically when no custom MP3 is placed at
 * public/music/birthday-song.mp3.
 */

interface MelodyStep {
  freq: number;
  beats: number;
}

// Soothing Raga Bhupali pentatonic phrase (Sa Re Ga Pa Dha Sa': C D E G A C5)
const BENGALI_INSTRUMENTAL: MelodyStep[] = [
  { freq: 261.63, beats: 1.0 },  // Sa (C4)
  { freq: 293.66, beats: 0.75 }, // Re (D4)
  { freq: 329.63, beats: 1.25 }, // Ga (E4)
  { freq: 392.0, beats: 1.5 },   // Pa (G4)
  { freq: 329.63, beats: 0.75 }, // Ga (E4)
  { freq: 293.66, beats: 1.25 }, // Re (D4)
  { freq: 261.63, beats: 2.0 },  // Sa (C4)

  { freq: 329.63, beats: 0.75 }, // Ga (E4)
  { freq: 392.0, beats: 1.0 },   // Pa (G4)
  { freq: 440.0, beats: 1.0 },   // Dha (A4)
  { freq: 523.25, beats: 1.75 }, // Sa' (C5)
  { freq: 440.0, beats: 0.75 },  // Dha (A4)
  { freq: 392.0, beats: 1.5 },   // Pa (G4)

  { freq: 440.0, beats: 0.75 },  // Dha (A4)
  { freq: 392.0, beats: 0.75 },  // Pa (G4)
  { freq: 329.63, beats: 1.0 },  // Ga (E4)
  { freq: 392.0, beats: 1.0 },   // Pa (G4)
  { freq: 329.63, beats: 0.75 }, // Ga (E4)
  { freq: 293.66, beats: 1.25 }, // Re (D4)
  { freq: 261.63, beats: 2.5 },  // Sa (C4)
];

const BEAT_SECONDS = 0.52;

export class BuiltInMelodyPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  public async start(): Promise<void> {
    if (this.playing) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.14;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    this.playing = true;
    this.scheduleNext();
  }

  public pause(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }

  private scheduleNext(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;

    const step = BENGALI_INSTRUMENTAL[this.stepIndex];
    const duration = step.beats * BEAT_SECONDS;
    this.playSantoorNote(step.freq, duration);

    this.stepIndex = (this.stepIndex + 1) % BENGALI_INSTRUMENTAL.length;
    this.timerId = window.setTimeout(() => this.scheduleNext(), duration * 1000);
  }

  private playSantoorNote(freq: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const fundamental = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const harmonicGain = this.ctx.createGain();

    fundamental.type = "sine";
    fundamental.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);
    harmonicGain.gain.setValueAtTime(0.14, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.68, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(duration * 1.4, 0.55));

    fundamental.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    fundamental.start(now);
    harmonic.start(now);
    fundamental.stop(now + duration * 1.45);
    harmonic.stop(now + duration * 1.45);
  }
}

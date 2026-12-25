/**
 * "Auld Lang Syne" (traditional, public domain) as a quiet music box over a
 * warm pad, synthesised with Web Audio. Nothing is downloaded.
 */
type Note = [midi: number, beats: number];

const BEAT = 60 / 63;
const LOOP_BEATS = 72;

// The melody starts on a one-beat pickup before the first full bar.
const MELODY: Note[] = [
  [60, 1],
  [65, 1.5], [65, 0.5], [65, 1], [69, 1],
  [67, 1.5], [65, 0.5], [67, 1], [69, 1],
  [65, 1.5], [65, 0.5], [69, 1], [72, 1],
  [74, 3], [74, 1],
  [72, 1.5], [69, 0.5], [69, 1], [65, 1],
  [67, 1.5], [65, 0.5], [67, 1], [69, 1],
  [65, 1.5], [62, 0.5], [62, 1], [60, 1],
  [65, 3], [74, 1],
  [72, 1.5], [69, 0.5], [69, 1], [65, 1],
  [67, 1.5], [65, 0.5], [67, 1], [74, 1],
  [72, 1.5], [69, 0.5], [69, 1], [72, 1],
  [74, 3], [74, 1],
  [72, 1.5], [69, 0.5], [69, 1], [65, 1],
  [67, 1.5], [65, 0.5], [67, 1], [69, 1],
  [65, 1.5], [62, 0.5], [62, 1], [60, 1],
  [65, 3],
];

const F = [41, 53, 57, 60];
const C = [36, 52, 55, 60];
const Bb = [46, 53, 58, 62];
const Dm = [38, 53, 57, 62];

// One chord per half bar.
const PHRASE = [F, F, C, C, F, F, Bb, Bb, F, Dm, C, C, Bb, C, F, F];
const CHORDS = [...PHRASE, ...PHRASE, F, F];

const FIRST_BAR = 4;

interface Event {
  beat: number;
  play: (time: number) => void;
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export class MusicBox {
  private ctx: AudioContext;
  private master: GainNode;
  private bus: GainNode;
  private events: Event[];
  private index = 0;
  private loopStart = 0;
  private timer: number | undefined;
  private suspendTimer: number | undefined;

  constructor() {
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    this.bus = this.ctx.createGain();
    const reverb = this.ctx.createConvolver();
    reverb.buffer = this.roomImpulse(3.4);
    const wet = this.ctx.createGain();
    wet.gain.value = 0.55;
    this.bus.connect(this.master);
    this.bus.connect(reverb).connect(wet).connect(this.master);

    this.events = this.score();
    this.loopStart = this.ctx.currentTime + 0.15;
  }

  /** Must first be called from a user gesture, or the browser stays silent. */
  async play() {
    window.clearTimeout(this.suspendTimer);
    await this.ctx.resume();
    this.fadeTo(0.5, 0.9);
    window.clearInterval(this.timer);
    this.timer = window.setInterval(() => this.schedule(), 120);
    this.schedule();
  }

  pause() {
    this.fadeTo(0, 0.18);
    this.suspendTimer = window.setTimeout(() => {
      window.clearInterval(this.timer);
      void this.ctx.suspend();
    }, 700);
  }

  dispose() {
    window.clearInterval(this.timer);
    window.clearTimeout(this.suspendTimer);
    void this.ctx.close();
  }

  private fadeTo(value: number, timeConstant: number) {
    const now = this.ctx.currentTime;
    const { gain } = this.master;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.setTargetAtTime(value, now, timeConstant);
  }

  private schedule() {
    const horizon = this.ctx.currentTime + 0.6;
    for (;;) {
      const event = this.events[this.index];
      const time = this.loopStart + event.beat * BEAT;
      if (time > horizon) return;
      event.play(Math.max(time, this.ctx.currentTime));
      this.index += 1;
      if (this.index === this.events.length) {
        this.index = 0;
        this.loopStart += LOOP_BEATS * BEAT;
      }
    }
  }

  private score(): Event[] {
    const events: Event[] = [];

    let beat = FIRST_BAR - 1;
    for (const [midi, beats] of MELODY) {
      events.push({ beat, play: (t) => this.chime(midi + 12, t, 0.2, 2.6) });
      beat += beats;
    }

    CHORDS.forEach((chord, i) => {
      const at = FIRST_BAR + i * 2;
      const [root, ...voices] = chord;
      events.push({ beat: at, play: (t) => this.pad([root, ...voices], t, 2 * BEAT) });
      voices.forEach((midi, v) => {
        events.push({
          beat: at + 0.5 + v * 0.5,
          play: (t) => this.chime(midi, t, 0.05, 1.8),
        });
      });
    });

    return events.sort((a, b) => a.beat - b.beat);
  }

  private chime(midi: number, time: number, level: number, decay: number) {
    const partials: [ratio: number, gain: number, length: number][] = [
      [1, 1, 1],
      [2, 0.28, 0.6],
      [4.02, 0.09, 0.25],
    ];
    for (const [ratio, gain, length] of partials) {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.frequency.value = hz(midi) * ratio;
      env.gain.setValueAtTime(0.0001, time);
      env.gain.exponentialRampToValueAtTime(level * gain, time + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, time + decay * length);
      osc.connect(env).connect(this.bus);
      osc.start(time);
      osc.stop(time + decay * length + 0.05);
    }
  }

  private pad(chord: number[], time: number, length: number) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(0.045, time + 0.7);
    env.gain.setValueAtTime(0.045, time + length);
    env.gain.linearRampToValueAtTime(0, time + length + 1.1);
    filter.connect(env).connect(this.bus);
    for (const midi of chord) {
      for (const detune of [-5, 5]) {
        const osc = this.ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = hz(midi);
        osc.detune.value = detune;
        osc.connect(filter);
        osc.start(time);
        osc.stop(time + length + 1.2);
      }
    }
  }

  private roomImpulse(seconds: number) {
    const { sampleRate } = this.ctx;
    const length = Math.floor(sampleRate * seconds);
    const buffer = this.ctx.createBuffer(2, length, sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2;
      }
    }
    return buffer;
  }
}

/**
 * Background music for the overview film, generated live with the Web Audio
 * API in the style of an upbeat corporate introduction: warm piano arpeggios
 * over a I–V–vi–IV progression, a soft pad and bass, and light percussion
 * (kick, clap, shaker) that builds in after the opening bars. Each title
 * card gets an air whoosh and each reveal a soft chime. Nothing is
 * downloaded, and it loops without breaks for any film length.
 *
 * The voice always leads: the music drops and opens a gap in the speech
 * frequencies while the narrator talks.
 */

const midiToHz = (note) => 440 * 2 ** ((note - 69) / 12);

const BPM = 100;
const STEP = 60 / BPM / 2; // one eighth note (s)
const STEPS_PER_BAR = 8;

// C → G/B → Am → F: bright and hopeful; four bars that loop seamlessly.
const BARS = [
  { chord: [60, 64, 67], bass: 36, top: 76 },
  { chord: [59, 62, 67], bass: 35, top: 74 },
  { chord: [57, 60, 64], bass: 33, top: 72 },
  { chord: [57, 60, 65], bass: 29, top: 72 },
];
// Arpeggio over each bar, as offsets into [root, third, fifth] (+12 = octave).
const ARPEGGIO = [0, 2, 1 + 3, 2, 0 + 3, 2, 1 + 3, 2];

const MUSIC_LEVEL = 0.62;
const DUCKED_LEVEL = 0.26;
const INTRO_BARS = 4; // piano and pad only, then the rhythm comes in
const CLAP_FROM = 8;

/** A soft room built from decaying noise. */
function createReverb(ctx, seconds = 2.8) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2;
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

function createNoise(ctx, seconds = 2) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/**
 * Live by default. With `context` (an OfflineAudioContext) nothing plays:
 * the methods take a time `at` (s) and the whole track is rendered at once,
 * as renderScore does for the MP4.
 */
export function createAmbientScore({ context } = {}) {
  const offline = Boolean(context);
  const AudioContextClass = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
  if (!offline && !AudioContextClass) return null;

  const ctx = context ?? new AudioContextClass();
  const noise = createNoise(ctx);

  const master = ctx.createGain();
  master.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.knee.value = 8;
  limiter.ratio.value = 5;
  master.connect(limiter).connect(ctx.destination);

  // Music bus → "voice pocket" (a dip in the speech range while ducked).
  const music = ctx.createGain();
  music.gain.value = MUSIC_LEVEL;
  const pocket = ctx.createBiquadFilter();
  pocket.type = 'peaking';
  pocket.frequency.value = 2200;
  pocket.Q.value = 0.8;
  pocket.gain.value = 0;
  music.connect(pocket).connect(master);

  const effects = ctx.createGain();
  effects.gain.value = 1;
  effects.connect(master);

  const reverb = createReverb(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  reverb.connect(wet).connect(music);

  // Instrument buses
  const keys = ctx.createGain();
  keys.gain.value = 1;
  keys.connect(music);
  keys.connect(reverb);
  const drums = ctx.createGain();
  drums.gain.value = 1;
  drums.connect(music);
  const send = ctx.createGain(); // a little room on the clap
  send.gain.value = 0.5;
  send.connect(reverb);

  let musicOn = true;
  let ducked = false;
  let step = 0;
  let nextStepAt = 0;
  let timer = null;
  let closed = false;

  /* Instruments ----------------------------------------------------------- */

  const piano = (note, at, level = 0.055, length = 1.3) => {
    const frequency = midiToHz(note);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(level, at + 0.006);
    out.gain.exponentialRampToValueAtTime(level * 0.35, at + 0.35);
    out.gain.exponentialRampToValueAtTime(0.0001, at + length);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.3;
    filter.frequency.setValueAtTime(4200, at);
    filter.frequency.exponentialRampToValueAtTime(1100, at + 0.6);
    filter.connect(out).connect(keys);
    [
      { type: 'triangle', ratio: 1, mix: 1 },
      { type: 'sine', ratio: 2, mix: 0.28 },
      { type: 'sine', ratio: 3, mix: 0.08 },
    ].forEach(({ type, ratio, mix }) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency * ratio;
      const gain = ctx.createGain();
      gain.gain.value = mix;
      osc.connect(gain).connect(filter);
      osc.start(at);
      osc.stop(at + length + 0.05);
    });
  };

  const pad = (notes, at, length) => {
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(0.022, at + 0.8);
    out.gain.setValueAtTime(0.022, at + length - 0.3);
    out.gain.linearRampToValueAtTime(0, at + length + 0.9);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1300;
    filter.connect(out).connect(keys);
    notes.forEach((note) => {
      [-7, 7].forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = midiToHz(note);
        osc.detune.value = detune;
        osc.connect(filter);
        osc.start(at);
        osc.stop(at + length + 1);
      });
    });
  };

  const bass = (note, at, length) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToHz(note);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.13, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.05, at + length * 0.8);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(music);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };

  const kick = (at) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(130, at);
    osc.frequency.exponentialRampToValueAtTime(46, at + 0.13);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.34);
    osc.connect(gain).connect(drums);
    osc.start(at);
    osc.stop(at + 0.36);
  };

  const noiseHit = (at, { type, frequency, q = 0.7, level, decay, toRoom = false }) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    source.connect(filter).connect(gain).connect(drums);
    if (toRoom) gain.connect(send);
    source.start(at, Math.random() * 1.5, decay + 0.05);
  };

  const clap = (at) => noiseHit(at, { type: 'bandpass', frequency: 1400, q: 0.9, level: 0.11, decay: 0.16, toRoom: true });
  const shaker = (at, accent) => noiseHit(at, { type: 'highpass', frequency: 7500, level: accent ? 0.028 : 0.014, decay: 0.05 });

  const bell = (note, at, level = 0.03) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToHz(note);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 2.4);
    osc.connect(gain);
    gain.connect(keys);
    osc.start(at);
    osc.stop(at + 2.5);
  };

  /* Sequencer ------------------------------------------------------------- */

  const playStep = (at) => {
    const barNumber = Math.floor(step / STEPS_PER_BAR);
    const inBar = step % STEPS_PER_BAR;
    const bar = BARS[barNumber % BARS.length];
    const full = barNumber >= INTRO_BARS;

    // Piano arpeggio, every eighth note.
    const offset = ARPEGGIO[inBar];
    const note = bar.chord[offset % 3] + (offset >= 3 ? 12 : 0);
    piano(note, at, inBar === 0 ? 0.062 : 0.046);

    if (inBar === 0) {
      pad(bar.chord, at, STEP * STEPS_PER_BAR);
      piano(bar.chord[0] - 12, at, 0.05, 2.2); // a low left-hand note
      if (full) bass(bar.bass, at, STEP * 3.6);
    }
    if (full && inBar === 6) bass(bar.bass, at, STEP * 1.8);
    // A small bell answer at the end of every other bar.
    if (inBar === 5 && barNumber % 2 === 1) bell(bar.top, at, 0.022);

    if (full) {
      if (inBar === 0 || inBar === 4) kick(at);
      if (barNumber >= CLAP_FROM && (inBar === 2 || inBar === 6)) clap(at);
      shaker(at, inBar % 2 === 1);
    }
  };

  const scheduler = () => {
    if (closed) return;
    while (nextStepAt < ctx.currentTime + 0.25) {
      playStep(nextStepAt);
      nextStepAt += STEP;
      step += 1;
    }
  };

  const setMusicLevel = (seconds = 0.8, now = ctx.currentTime) => {
    const target = musicOn ? (ducked ? DUCKED_LEVEL : MUSIC_LEVEL) : 0;
    // Offline, changes are scheduled in time order and must all be kept.
    if (!offline) music.gain.cancelScheduledValues(now);
    music.gain.setTargetAtTime(target, now, seconds / 3);
    if (!offline) pocket.gain.cancelScheduledValues(now);
    pocket.gain.setTargetAtTime(ducked ? -7 : 0, now, seconds / 3);
  };
  const running = () => offline || ctx.state === 'running';

  return {
    /** Starts the music with a quick fade-in and an opening chime. */
    start(now = ctx.currentTime) {
      if (closed) return;
      if (!offline) ctx.resume();
      step = 0;
      nextStepAt = now + 0.6;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(0, now);
      master.gain.linearRampToValueAtTime(0.9, now + 1.2);
      // Opening: a bright chime as the film opens from a point of light.
      [84, 88, 91].forEach((note, index) => bell(note, now + 0.25 + index * 0.09, 0.03));
      if (offline) return;
      scheduler();
      timer = window.setInterval(scheduler, 60);
    },

    /** Offline: writes every note up to `seconds`. */
    scheduleUntil(seconds) {
      while (nextStepAt < seconds) {
        playStep(nextStepAt);
        nextStepAt += STEP;
        step += 1;
      }
    },

    /** Offline: the music fades away at the end of the film. */
    fadeOut(at, seconds) {
      master.gain.setValueAtTime(0.9, at);
      master.gain.linearRampToValueAtTime(0, at + seconds);
    },

    pause() {
      if (!closed) ctx.suspend();
    },

    resume() {
      if (!closed) ctx.resume();
    },

    /** An air whoosh as a title card opens. */
    transition(now = ctx.currentTime) {
      if (closed || !musicOn || !running()) return;
      const source = ctx.createBufferSource();
      source.buffer = noise;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 1.2;
      band.frequency.setValueAtTime(500, now);
      band.frequency.exponentialRampToValueAtTime(3800, now + 0.55);
      band.frequency.exponentialRampToValueAtTime(900, now + 1.1);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      source.connect(band).connect(gain);
      gain.connect(effects);
      gain.connect(reverb);
      source.start(now, 0, 1.3);
    },

    /** A soft chime as a title card closes onto its scene. */
    reveal(now = ctx.currentTime) {
      if (closed || !musicOn || !running()) return;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1320, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.18);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc.connect(gain);
      gain.connect(effects);
      gain.connect(reverb);
      osc.start(now);
      osc.stop(now + 0.55);
    },

    /** Lowers the music and clears room for the voice while it speaks. */
    duck(on, at = ctx.currentTime) {
      if (closed) return;
      ducked = on;
      setMusicLevel(on ? 0.45 : 1.4, at);
    },

    setMusic(on) {
      if (closed) return;
      musicOn = on;
      setMusicLevel(0.5);
      effects.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.1);
    },

    /** Fades out and releases the audio device. */
    close() {
      if (closed) return;
      closed = true;
      window.clearInterval(timer);
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0, now, 0.25);
      window.setTimeout(() => ctx.close().catch(() => {}), 1200);
    },
  };
}

/**
 * The whole score as one AudioBuffer, for the MP4: whooshes at each scene,
 * chimes at each reveal, and the music lowered under each voice line.
 * Times are in seconds: `scenes` are scene starts, `speech` is [from, to].
 */
export function renderScore({ seconds, scenes = [], reveals = [], speech = [], sampleRate = 48000 }) {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * sampleRate), sampleRate);
  const score = createAmbientScore({ context: ctx });
  score.start(0);
  score.scheduleUntil(seconds);
  scenes.slice(1).forEach((at) => score.transition(at));
  reveals.forEach((at) => score.reveal(at));
  speech
    .flatMap(([from, to]) => [
      [from, true],
      [to, false],
    ])
    .sort((a, b) => a[0] - b[0])
    .forEach(([at, on]) => score.duck(on, at));
  score.fadeOut(Math.max(0, seconds - 3), 3);
  return ctx.startRendering();
}

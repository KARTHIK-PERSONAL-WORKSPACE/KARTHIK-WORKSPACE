/**
 * Background music for the overview film, generated live with the Web Audio
 * API: a slow, warm chord progression with a soft room reverb, a few bell
 * notes, a low swell for the opening and a gentle air sweep between scenes.
 * Nothing is downloaded, and it loops without breaks for any film length.
 */

const midiToHz = (note) => 440 * 2 ** ((note - 69) / 12);

// Fmaj7 → G6 → Am7 → Cmaj7/E: calm and hopeful, it loops seamlessly.
const PROGRESSION = [
  { notes: [41, 48, 52, 57, 60], bells: [72, 76, 69] },
  { notes: [43, 50, 52, 59, 62], bells: [74, 71, 79] },
  { notes: [45, 52, 55, 60, 64], bells: [76, 72, 79] },
  { notes: [40, 48, 55, 59, 64], bells: [71, 76, 67] },
];
const CHORD_SECONDS = 6;
// The voice always leads: the music sits low and drops further under speech.
const MUSIC_LEVEL = 0.5;
const DUCKED_LEVEL = 0.15;

/** A short, soft room built from decaying noise. */
function createReverb(ctx, seconds = 3.6) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

function noiseBuffer(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export function createAmbientScore() {
  const AudioContextClass = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
  if (!AudioContextClass) return null;

  const ctx = new AudioContextClass();
  const master = ctx.createGain();
  master.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 4;
  master.connect(limiter).connect(ctx.destination);

  // Music bus (ducks under the voice) and an effects bus (scene sweeps).
  const music = ctx.createGain();
  music.gain.value = MUSIC_LEVEL;
  const effects = ctx.createGain();
  effects.gain.value = 1;
  music.connect(master);
  effects.connect(master);

  const reverb = createReverb(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  reverb.connect(wet).connect(music);

  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 1500;
  tone.Q.value = 0.4;
  const dry = ctx.createGain();
  dry.gain.value = 0.7;
  tone.connect(dry).connect(music);
  tone.connect(reverb);

  let musicOn = true;
  let ducked = false;
  let nextChordAt = 0;
  let chordIndex = 0;
  let timer = null;
  let closed = false;

  const playPadNote = (note, at, length, level) => {
    const frequency = midiToHz(note);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 2.2);
    gain.gain.setValueAtTime(level, at + length - 0.2);
    gain.gain.linearRampToValueAtTime(0, at + length + 2.8);
    gain.connect(tone);
    [
      { type: 'sine', detune: 0, mix: 1 },
      { type: 'triangle', detune: 6, mix: 0.35 },
      { type: 'sine', detune: -5, mix: 0.5 },
    ].forEach(({ type, detune, mix }) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      osc.detune.value = detune;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = mix;
      osc.connect(voiceGain).connect(gain);
      osc.start(at);
      osc.stop(at + length + 3);
    });
  };

  const playBell = (note, at, level = 0.05) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToHz(note);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 3.2);
    osc.connect(gain);
    gain.connect(reverb);
    gain.connect(dry);
    osc.start(at);
    osc.stop(at + 3.3);
  };

  const scheduleChord = (at) => {
    const chord = PROGRESSION[chordIndex % PROGRESSION.length];
    chord.notes.forEach((note, index) => playPadNote(note, at, CHORD_SECONDS, index === 0 ? 0.075 : 0.042));
    chord.bells.forEach((note, index) => playBell(note, at + 1.2 + index * 1.6, 0.032));
    chordIndex += 1;
  };

  const scheduler = () => {
    if (closed) return;
    while (nextChordAt < ctx.currentTime + 1.5) {
      scheduleChord(nextChordAt);
      nextChordAt += CHORD_SECONDS;
    }
  };

  const setMusicLevel = (seconds = 0.8) => {
    const target = musicOn ? (ducked ? DUCKED_LEVEL : MUSIC_LEVEL) : 0;
    music.gain.cancelScheduledValues(ctx.currentTime);
    music.gain.setTargetAtTime(target, ctx.currentTime, seconds / 3);
  };

  return {
    /** Starts the music with a slow fade-in and a low opening swell. */
    start() {
      if (closed) return;
      ctx.resume();
      const now = ctx.currentTime;
      nextChordAt = now + 0.05;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(0, now);
      master.gain.linearRampToValueAtTime(0.9, now + 2.5);
      // Opening swell: a deep tone that rises and settles.
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(41, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 2.5);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 1.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5);
      osc.connect(gain).connect(effects);
      osc.start(now);
      osc.stop(now + 5.1);
      scheduler();
      timer = window.setInterval(scheduler, 300);
    },

    pause() {
      if (!closed) ctx.suspend();
    },

    resume() {
      if (!closed) ctx.resume();
    },

    /** A soft air sweep that marks a scene change. */
    transition() {
      if (closed || !musicOn || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer(ctx, 1.6);
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 0.9;
      band.frequency.setValueAtTime(300, now);
      band.frequency.exponentialRampToValueAtTime(2400, now + 1.1);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
      source.connect(band).connect(gain);
      gain.connect(effects);
      gain.connect(reverb);
      source.start(now);
    },

    /** Lowers the music while the voice speaks. */
    duck(on) {
      if (closed) return;
      ducked = on;
      setMusicLevel(on ? 0.5 : 1.6);
    },

    setMusic(on) {
      if (closed) return;
      musicOn = on;
      setMusicLevel(0.6);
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

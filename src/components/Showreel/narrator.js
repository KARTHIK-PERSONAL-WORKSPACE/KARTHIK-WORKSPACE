/**
 * Voice-over for the overview film, using the browser's own speech voices
 * (Web Speech API), so nothing has to be recorded or hosted. It prefers the
 * natural-sounding English voices that Edge and Chrome offer. Where speech is
 * not available the film still plays, with captions.
 */

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

/**
 * Clearest English voice available, best first: the natural (neural) voices
 * in Edge, then Google's voices in Chrome, then the clearest Windows and
 * Apple voices. The flatter older voices come last.
 */
const PREFERRED = [/natural|neural/i, /google uk english female/i, /google us english/i, /google uk english male/i, /google/i, /aria|jenny|sonia|libby|neerja|guy|ryan/i, /samantha|daniel|karen|moira/i, /mark/i, /zira/i, /heera/i, /ravi/i, /hazel|susan|george/i];

function pickVoice() {
  const voices = synth?.getVoices?.() ?? [];
  const english = voices.filter((voice) => /^en(-|_|$)/i.test(voice.lang));
  const rank = (voice) => {
    const index = PREFERRED.findIndex((pattern) => pattern.test(voice.name));
    return index === -1 ? PREFERRED.length : index;
  };
  return english.sort((a, b) => rank(a) - rank(b))[0] ?? voices[0] ?? null;
}

/** Splits a line at sentence breaks and colons so the voice pauses naturally. */
const phrases = (text) =>
  String(text)
    .split(/(?<=[.!?:])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

export function createNarrator() {
  let voice = null;
  let current = null; // kept so the browser does not drop the utterance early
  let speaking = false;

  const loadVoice = () => {
    voice = pickVoice();
  };
  if (synth) {
    loadVoice();
    synth.addEventListener?.('voiceschanged', loadVoice);
  }

  return {
    supported: Boolean(synth && typeof window.SpeechSynthesisUtterance === 'function'),

    /** Speaks a line; `onStart` and `onEnd` let the music duck under the voice. */
    speak(text, { onStart, onEnd } = {}) {
      if (!synth) return;
      synth.cancel();
      const parts = phrases(text);
      const token = {};
      current = token;
      speaking = true;
      let started = false;
      const finish = () => {
        if (current !== token) return;
        speaking = false;
        current = null;
        onEnd?.();
      };
      parts.forEach((part, index) => {
        const utterance = new window.SpeechSynthesisUtterance(part);
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang;
        } else {
          utterance.lang = 'en-GB';
        }
        // A touch slower than normal speech: clearer over music.
        utterance.rate = /natural|neural|google/i.test(voice?.name ?? '') ? 0.95 : 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.onstart = () => {
          if (current !== token || started) return;
          started = true;
          onStart?.();
        };
        if (index === parts.length - 1) {
          utterance.onend = finish;
          utterance.onerror = finish;
        } else {
          utterance.onerror = finish;
        }
        token[index] = utterance; // keeps each utterance alive until spoken
        synth.speak(utterance);
      });
    },

    cancel() {
      current = null;
      speaking = false;
      synth?.cancel();
    },

    pause() {
      synth?.pause();
    },

    resume() {
      synth?.resume();
    },

    isSpeaking() {
      return speaking && Boolean(current);
    },

    dispose() {
      this.cancel();
      synth?.removeEventListener?.('voiceschanged', loadVoice);
    },
  };
}

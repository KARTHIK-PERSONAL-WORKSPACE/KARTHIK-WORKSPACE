/**
 * Voice-over for the overview film, using the browser's own speech voices
 * (Web Speech API), so nothing has to be recorded or hosted. It prefers the
 * natural-sounding English voices that Edge and Chrome offer. Where speech is
 * not available the film still plays, with captions.
 */

const synth =
  typeof window !== "undefined" ? window.speechSynthesis : undefined;

/**
 * The voice is a male, Indian English voice, for clear and familiar speech.
 * Best first: Edge's natural Indian male voice (Prabhat), Apple's (Rishi),
 * Windows' (Ravi); then other natural male English voices; then any male
 * English voice. Female voices are used only when no male voice exists.
 */
const MALE =
  /prabhat|rishi|ravi|hemant|madhur|ryan|guy|andrew|brian|christopher|eric|roger|steffan|thomas|william|liam|james|george|daniel|mark|david|google uk english male|\bmale\b/i;
const NATURAL = /natural|neural|online/i;
const isIndianEnglish = (voice) => /^en[-_]IN$/i.test(voice.lang);

function rankVoice(voice) {
  const male = MALE.test(voice.name);
  const natural = NATURAL.test(voice.name);
  if (male && isIndianEnglish(voice) && natural) return 0;
  if (male && isIndianEnglish(voice)) return 1;
  if (male && natural) return 2;
  if (/google uk english male/i.test(voice.name)) return 3;
  if (male) return 4;
  if (isIndianEnglish(voice)) return 5;
  return 6;
}

function pickVoice() {
  const voices = synth?.getVoices?.() ?? [];
  const english = voices.filter((voice) => /^en(-|_|$)/i.test(voice.lang));
  return (
    [...english].sort((a, b) => rankVoice(a) - rankVoice(b))[0] ??
    voices[0] ??
    null
  );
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
    synth.addEventListener?.("voiceschanged", loadVoice);
  }

  return {
    supported: Boolean(
      synth && typeof window.SpeechSynthesisUtterance === "function",
    ),

    /** Name of the voice in use, e.g. "Microsoft Ravi - English (India)". */
    get voiceName() {
      return voice?.name ?? null;
    },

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
          utterance.lang = "en-GB";
        }
        // A touch slower than normal speech: clearer over music.
        utterance.rate = NATURAL.test(voice?.name ?? "") ? 0.95 : 0.9;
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
      synth?.removeEventListener?.("voiceschanged", loadVoice);
    },
  };
}

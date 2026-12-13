import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
import {
  Captions,
  CaptionsOff,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { colors } from '../../theme/tokens';
import { formatClock, STATEMENT_MS } from '../../utils/showreel';
import { prefersReducedMotion } from '../../utils/scroll';
import { createAmbientScore } from './ambientScore';
import { facts, film } from './film';
import { FILM_SCENES } from './sceneMap';
import FilmBackdrop from './FilmBackdrop';
import { crossIn, crossOut, fs, irisOpen, pushIn } from './filmMotion';
import FilmStatement from './FilmStatement';
import { createNarrator } from './narrator';

const THEATRE = '#08111F';
const TOP_BAR = 56;
const CONTROLS = 96;
const MAX_HOLD = 6000; // longest wait for the voice to finish a line (ms)
const CROSSFADE = 900;

const sceneIndexAt = (scenes, time) => {
  for (let index = scenes.length - 1; index >= 0; index -= 1) if (time >= scenes[index].start) return index;
  return 0;
};

/** The film fills the whole screen; sizes scale with its shorter side. */
function useFrameSize(ref) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  const { width, height } = box;
  const portrait = width > 0 && width / Math.max(1, height) < 0.9;
  const unit = Math.min(width, height) / 100;
  // Room kept clear at the bottom of each scene: the controls, then captions.
  const captionRoom = portrait ? Math.max(CONTROLS + 120, height * 0.3) : Math.max(CONTROLS + 80, unit * 19);
  return { width, height, portrait, unit, captionRoom };
}

function ControlButton({ label, onClick, children }) {
  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} onClick={onClick} sx={{ color: 'rgba(255,255,255,0.86)', '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}>
        {children}
      </IconButton>
    </Tooltip>
  );
}

/**
 * The overview film: a full-screen player that plays the scenes in order with
 * voice-over, background music and captions. Space plays or pauses, the
 * arrow keys move between chapters, C toggles captions, M mutes, Esc closes.
 *
 * `render` is for recording the MP4 (scripts/render-film): no audio, no
 * controls and no end buttons; the voice and music are added by ffmpeg.
 */
export default function FilmPlayer({ onClose, render = false }) {
  const { scenes, total } = film;
  const [reduced] = useState(prefersReducedMotion);
  const [voiceSupported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);

  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [musicOn, setMusicOn] = useState(true);
  const [take, setTake] = useState(0); // bumps on every jump so scenes replay
  const [chrome, setChrome] = useState(true);

  const timeRef = useRef(0);
  const playingRef = useRef(true);
  const voiceRef = useRef(!render);
  const spokenRef = useRef(-1);
  const holdRef = useRef(0);
  const interruptedRef = useRef(false);
  const narratorRef = useRef(null);
  const scoreRef = useRef(null);
  const hideTimer = useRef(null);
  const rootRef = useRef(null);
  const frame = useFrameSize(rootRef);

  const index = sceneIndexAt(scenes, time);
  const scene = scenes[index];
  const local = time - scene.start;
  const ended = time >= total;

  // Audio: created once when the film opens, released when it closes.
  useEffect(() => {
    if (render) return undefined;
    const narrator = createNarrator();
    const score = createAmbientScore();
    narratorRef.current = narrator;
    scoreRef.current = score;
    score?.start();
    return () => {
      narrator.dispose();
      score?.close();
    };
  }, [render]);

  // The clock: advances the film, starts each voice line, and waits briefly
  // for a line to finish before moving on, so the voice is never cut off.
  useEffect(() => {
    let frameId;
    let last = performance.now();
    const tick = (now) => {
      const delta = Math.min(now - last, 100);
      last = now;
      if (playingRef.current) {
        let next = timeRef.current + delta;
        const currentIndex = sceneIndexAt(scenes, timeRef.current);
        const current = scenes[currentIndex];
        const end = current.start + current.duration;
        const narrator = narratorRef.current;
        if (next >= end && currentIndex < scenes.length - 1 && narrator?.isSpeaking() && holdRef.current < MAX_HOLD) {
          holdRef.current += delta;
          next = end - 1;
        } else if (next >= end) {
          holdRef.current = 0;
        }
        if (next >= total) {
          next = total;
          playingRef.current = false;
          setPlaying(false);
        }
        const nextIndex = sceneIndexAt(scenes, next);
        const target = scenes[nextIndex];
        // A soft accent in the music as a title card opens onto its scene.
        if (target.contentAt && next - target.start >= target.contentAt && timeRef.current - target.start < target.contentAt) {
          scoreRef.current?.reveal();
        }
        if (voiceRef.current && spokenRef.current !== nextIndex && next - target.start >= target.voiceAt && next < total) {
          spokenRef.current = nextIndex;
          narrator?.speak(target.spoken, {
            onStart: () => scoreRef.current?.duck(true),
            onEnd: () => scoreRef.current?.duck(false),
          });
        }
        timeRef.current = next;
        setTime(next);
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [scenes, total]);

  // Crossfade: keep the outgoing scene on screen while the new one comes in.
  const [shown, setShown] = useState({ index, take, previous: null });
  if (shown.index !== index || shown.take !== take) {
    setShown({ index, take, previous: shown.take === take ? { index: shown.index, take: shown.take } : null });
  }
  useEffect(() => {
    if (!shown.previous) return undefined;
    const timer = window.setTimeout(() => setShown((state) => ({ ...state, previous: null })), CROSSFADE + 50);
    return () => window.clearTimeout(timer);
  }, [shown.previous]);

  // A soft sweep in the music at each new scene.
  const firstScene = useRef(true);
  useEffect(() => {
    if (firstScene.current) {
      firstScene.current = false;
      return;
    }
    scoreRef.current?.transition();
  }, [index, take]);

  const jumpTo = useCallback(
    (target) => {
      const next = Math.max(0, Math.min(scenes.length - 1, target));
      narratorRef.current?.cancel();
      scoreRef.current?.duck(false);
      spokenRef.current = -1;
      holdRef.current = 0;
      interruptedRef.current = false;
      timeRef.current = scenes[next].start;
      setTime(scenes[next].start);
      setTake((value) => value + 1);
      if (!playingRef.current) {
        playingRef.current = true;
        setPlaying(true);
        scoreRef.current?.resume();
      }
    },
    [scenes],
  );

  const togglePlay = useCallback(() => {
    if (timeRef.current >= total) {
      jumpTo(0);
      return;
    }
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);
    const narrator = narratorRef.current;
    if (next) {
      scoreRef.current?.resume();
      // Pausing speech is unreliable in some browsers, so a line cut by a
      // pause is spoken again from its start.
      if (interruptedRef.current) spokenRef.current = -1;
      interruptedRef.current = false;
    } else {
      scoreRef.current?.pause();
      if (narrator?.isSpeaking()) interruptedRef.current = true;
      narrator?.cancel();
      scoreRef.current?.duck(false);
    }
  }, [jumpTo, total]);

  const previousScene = useCallback(() => {
    const current = sceneIndexAt(scenes, timeRef.current);
    jumpTo(timeRef.current - scenes[current].start > 2000 ? current : current - 1);
  }, [jumpTo, scenes]);
  const nextScene = useCallback(() => jumpTo(sceneIndexAt(scenes, timeRef.current) + 1), [jumpTo, scenes]);

  const toggleVoice = useCallback(() => {
    setVoiceOn((on) => {
      voiceRef.current = !on;
      if (on) {
        narratorRef.current?.cancel();
        scoreRef.current?.duck(false);
      }
      return !on;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicOn((on) => {
      scoreRef.current?.setMusic(!on);
      return !on;
    });
  }, []);

  // Controls fade away while the film plays and come back on any movement.
  const scheduleHide = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (playingRef.current) setChrome(false);
    }, 2800);
  }, []);
  const wake = useCallback(() => {
    setChrome(true);
    scheduleHide();
  }, [scheduleHide]);
  useEffect(() => {
    scheduleHide();
    return () => window.clearTimeout(hideTimer.current);
  }, [scheduleHide]);
  const showChrome = !render && (chrome || !playing);

  // Keys work as soon as the film opens.
  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  const handleKeyDown = (event) => {
    wake();
    const key = event.key.toLowerCase();
    // Space and Enter on a focused button press that button instead.
    if ((key === ' ' || key === 'enter') && event.target.closest?.('button')) return;
    if (key === ' ' || key === 'k') {
      event.preventDefault();
      togglePlay();
    } else if (key === 'arrowright') {
      event.preventDefault();
      nextScene();
    } else if (key === 'arrowleft') {
      event.preventDefault();
      previousScene();
    } else if (key === 'c') {
      setCaptions((on) => !on);
    } else if (key === 'm') {
      const mute = voiceOn || musicOn;
      if (voiceOn === mute) toggleVoice();
      if (musicOn === mute) toggleMusic();
    }
  };

  const renderScene = (sceneIndex, sceneTake, leaving) => {
    const item = scenes[sceneIndex];
    const Scene = FILM_SCENES[item.scene];
    if (!Scene) return null;
    // A chapter with a title card shows its scene only as the card closes,
    // so the scene's own animations start from there.
    const sceneLocal = (leaving ? item.duration : time - item.start) - item.contentAt;
    if (sceneLocal < 0) return null;
    const motion = reduced
      ? `${leaving ? crossOut : crossIn} ${CROSSFADE}ms ease both`
      : `${pushIn} ${item.duration + CROSSFADE}ms linear both, ${leaving ? crossOut : crossIn} ${CROSSFADE}ms ease both`;
    return (
      <Box
        key={`${sceneIndex}-${sceneTake}`}
        aria-hidden={leaving || undefined}
        sx={{ position: 'absolute', inset: 0, animation: motion, transformOrigin: '50% 45%', pointerEvents: leaving ? 'none' : 'auto' }}
      >
        <Scene local={sceneLocal} portrait={frame.portrait} facts={facts} />
      </Box>
    );
  };

  const scrim = (direction) => `linear-gradient(${direction}, rgba(8, 17, 31, 0.62), rgba(8, 17, 31, 0))`;
  const chromeFade = { opacity: showChrome ? 1 : 0, transition: 'opacity 450ms ease', pointerEvents: showChrome ? 'auto' : 'none' };

  return (
    <Box
      ref={rootRef}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onMouseMove={wake}
      onTouchStart={wake}
      sx={{ outline: 'none', position: 'relative', height: '100%', overflow: 'hidden', bgcolor: THEATRE, color: '#fff', cursor: showChrome ? 'auto' : 'none' }}
    >
      {/* The film, edge to edge */}
      {frame.width > 0 && (
        <Box
          onClick={togglePlay}
          role="img"
          aria-label={`${film.title}: ${scene.chapter}. ${scene.caption}`}
          sx={{
            '--u': `${frame.unit}px`,
            '--caption-room': `${frame.captionRoom}px`,
            '--top-room': `${TOP_BAR + 8}px`,
            position: 'absolute',
            inset: 0,
            bgcolor: colors.canvas,
            color: colors.ink,
            overflow: 'hidden',
            cursor: 'pointer',
            // The film opens from a single point of light.
            animation: reduced ? 'none' : `${irisOpen} 1900ms linear 150ms both`,
            '&, & *, & *::before, & *::after': { animationPlayState: playing ? 'running' : 'paused' },
          }}
        >
          <FilmBackdrop playing={playing} reduced={reduced} />

          {shown.previous && renderScene(shown.previous.index, shown.previous.take, true)}
          {renderScene(index, take, false)}

          {/* Title card that opens the chapter */}
          {scene.statement && local < STATEMENT_MS + 50 && (
            <FilmStatement key={`card-${index}-${take}`} text={scene.statement} motif={scene.motif} number={index + 1} chapter={scene.chapter} reduced={reduced} />
          )}

          {/* Soft vignette, for a filmed look */}
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 calc(var(--u) * 26) rgba(14, 27, 51, 0.14)' }} />

          {/* Captions sit just above the controls */}
          {captions && !ended && (
            <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: showChrome ? `${CONTROLS + 10}px` : 'max(20px, calc(var(--u) * 5))', transition: 'bottom 450ms ease', display: 'flex', justifyContent: 'center', px: 'max(16px, calc(var(--u) * 6))', pointerEvents: 'none', zIndex: 1 }}>
              <Box
                key={`${index}-${take}`}
                sx={{
                  maxWidth: 'min(100%, calc(var(--u) * 140))',
                  px: 'max(12px, calc(var(--u) * 2.4))',
                  py: 'max(7px, calc(var(--u) * 1.1))',
                  borderRadius: 'max(6px, calc(var(--u) * 1))',
                  bgcolor: 'rgba(14, 27, 51, 0.86)',
                  color: '#fff',
                  fontSize: fs(2.05, 13),
                  lineHeight: 1.45,
                  textAlign: 'center',
                  opacity: local >= scene.voiceAt - 200 ? 1 : 0,
                  transform: local >= scene.voiceAt - 200 ? 'none' : 'translateY(6px)',
                  transition: 'opacity 500ms ease, transform 600ms ease',
                }}
              >
                {scene.caption}
              </Box>
            </Box>
          )}

          {/* Paused */}
          {!render && !playing && !ended && (
            <Box aria-hidden sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', bgcolor: 'rgba(8, 17, 31, 0.16)' }}>
              <Box sx={{ width: 'max(60px, calc(var(--u) * 12))', height: 'max(60px, calc(var(--u) * 12))', borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(14, 27, 51, 0.84)', color: '#fff' }}>
                <Play size={26} style={{ marginLeft: 3 }} />
              </Box>
            </Box>
          )}

          {/* End: watch again or go to the portfolio */}
          {!render && ended && (
            <Box
              onClick={(event) => event.stopPropagation()}
              sx={{ position: 'absolute', left: 0, right: 0, bottom: `calc(${CONTROLS}px + var(--u) * 6)`, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5, px: 2, cursor: 'default', animation: `${crossIn} 800ms ease both`, zIndex: 1 }}
            >
              <Button variant="outlined" startIcon={<RotateCcw size={16} />} onClick={() => jumpTo(0)} sx={{ bgcolor: '#fff' }}>
                Watch again
              </Button>
              <Button variant="contained" onClick={onClose}>
                Explore the portfolio
              </Button>
            </Box>
          )}
        </Box>
      )}

      {/* Top bar, over the film */}
      {!render && (
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2, height: TOP_BAR + 24, pb: 3, display: 'flex', alignItems: 'center', gap: 2, px: { xs: 1.5, sm: 3 }, background: scrim('to bottom'), ...chromeFade }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography component="h2" id="film-title" sx={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.2 }}>
              {film.title}
            </Typography>
            <Typography sx={{ fontFamily: 'ui-monospace, Consolas, monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.78)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {String(index + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')} · {scene.chapter}
            </Typography>
          </Box>
          <ControlButton label="Close film (Esc)" onClick={onClose}>
            <X size={20} />
          </ControlButton>
        </Box>
      )}

      {/* Controls, over the film */}
      {!render && (
        <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 2, height: CONTROLS, px: { xs: 1.5, sm: 3 }, pt: 1.5, background: scrim('to top'), ...chromeFade }}>
          <Box role="group" aria-label="Chapters" sx={{ display: 'flex', gap: '3px', height: 14, alignItems: 'center' }}>
            {scenes.map((item, sceneIndex) => {
              const progress = Math.min(1, Math.max(0, (time - item.start) / item.duration));
              return (
                <Tooltip key={item.id} title={`${sceneIndex + 1}. ${item.chapter}`}>
                  <Box
                    component="button"
                    type="button"
                    aria-label={`Chapter ${sceneIndex + 1}: ${item.chapter}`}
                    aria-current={sceneIndex === index ? 'step' : undefined}
                    onClick={() => jumpTo(sceneIndex)}
                    sx={{
                      flex: item.duration,
                      height: 14,
                      p: 0,
                      border: 0,
                      bgcolor: 'transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      '&:hover > span, &:focus-visible > span': { height: 6 },
                      '&:focus-visible': { outline: '2px solid #fff', outlineOffset: 2 },
                    }}
                  >
                    <Box component="span" sx={{ position: 'relative', display: 'block', width: '100%', height: 3, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.22)', overflow: 'hidden', transition: 'height 150ms ease' }}>
                      <Box component="span" sx={{ position: 'absolute', inset: 0, bgcolor: '#fff', transformOrigin: 'left', transform: `scaleX(${progress})` }} />
                    </Box>
                  </Box>
                </Tooltip>
              );
            })}
          </Box>

          <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: { xs: 0, sm: 0.5 } }}>
            <ControlButton label="Previous chapter (←)" onClick={previousScene}>
              <SkipBack size={19} />
            </ControlButton>
            <ControlButton label={ended ? 'Watch again' : playing ? 'Pause (Space)' : 'Play (Space)'} onClick={togglePlay}>
              {ended ? <RotateCcw size={21} /> : playing ? <Pause size={22} /> : <Play size={22} />}
            </ControlButton>
            <ControlButton label="Next chapter (→)" onClick={nextScene}>
              <SkipForward size={19} />
            </ControlButton>
            <Typography sx={{ ml: 1, fontFamily: 'ui-monospace, Consolas, monospace', fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
              {formatClock(time)} / {formatClock(total)}
            </Typography>
            <Box sx={{ flex: 1 }} />
            {voiceSupported && (
              <ControlButton label={voiceOn ? 'Turn voice-over off' : 'Turn voice-over on'} onClick={toggleVoice}>
                {voiceOn ? <Mic size={19} /> : <MicOff size={19} />}
              </ControlButton>
            )}
            <ControlButton label={musicOn ? 'Turn music off' : 'Turn music on'} onClick={toggleMusic}>
              {musicOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </ControlButton>
            <ControlButton label={captions ? 'Hide captions (C)' : 'Show captions (C)'} onClick={() => setCaptions((on) => !on)}>
              {captions ? <Captions size={19} /> : <CaptionsOff size={19} />}
            </ControlButton>
          </Box>
        </Box>
      )}
    </Box>
  );
}

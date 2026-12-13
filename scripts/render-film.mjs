#!/usr/bin/env node
/**
 * Renders the overview film ("Watch the overview") to an MP4 with ffmpeg.
 *
 *   npm run render:film            → media/overview-film.mp4 (1920×1080, 30 fps)
 *   node scripts/render-film.mjs --out media/film.mp4 --width 1280 --height 720 --fps 30
 *   node scripts/render-film.mjs --from 90 --seconds 20 --out preview.mp4   (quick silent preview of a segment)
 *
 * How it works, with nothing extra to install (needs Node 22+, ffmpeg on the
 * PATH, Chrome or Edge, and Windows for the voice):
 *   1. Builds the site and serves it with `vite preview`.
 *   2. Opens ?render-film in headless Chrome: the film alone, no controls.
 *   3. Records each voice line to WAV with a Windows voice (scripts/film/voice.ps1)
 *      and stretches each scene so its line always fits.
 *   4. Renders the music offline in the page, with the same score as the film.
 *   5. Steps the film's clock frame by frame (every animation is set to the
 *      exact time), screenshots each frame and streams them to ffmpeg.
 *   6. Mixes voice and music and muxes them into the final MP4.
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* Options ------------------------------------------------------------------ */
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const OUT = resolve(ROOT, option('out', 'media/overview-film.mp4'));
const WIDTH = Number(option('width', 1920));
const HEIGHT = Number(option('height', 1080));
const FPS = Number(option('fps', 30));
const PORT = Number(option('port', 5188));
const DEBUG_PORT = Number(option('debug-port', 9339));
const VOICE = option('voice', 'Microsoft Ravi');
const SKIP_BUILD = args.includes('--skip-build');
const KEEP = args.includes('--keep-temp');
const LIMIT = Number(option('seconds', 0)); // render only N seconds (for a quick check)
const FROM = Number(option('from', 0)); // start the check at this second (video only, no audio)

const BROWSERS = [
  option('browser', ''),
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const log = (...parts) => console.log('[render-film]', ...parts);
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function run(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, { cwd: ROOT, encoding: 'utf8', shell: false, ...options });
  if (result.status !== 0) throw new Error(`${command} failed:\n${result.stderr || result.stdout || result.error}`);
  return result.stdout;
}

const probeSeconds = (file) => Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).trim());

async function waitFor(url, ms = 30000) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

/* A small Chrome DevTools Protocol client ---------------------------------- */
class Cdp {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.nextId = 1;
    this.pending = new Map();
    this.socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (!message.id || !this.pending.has(message.id)) return;
      const { done, fail } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) fail(new Error(`${message.error.message} ${message.error.data ?? ''}`));
      else done(message.result);
    });
  }

  open() {
    return new Promise((done, fail) => {
      this.socket.addEventListener('open', done, { once: true });
      this.socket.addEventListener('error', fail, { once: true });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise((done, fail) => this.pending.set(id, { done, fail }));
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(`Page error: ${result.exceptionDetails.exception?.description ?? result.exceptionDetails.text}`);
    return result.result.value;
  }

  close() {
    this.socket.close();
  }
}

/**
 * Injected before the page loads: the page's clock stands still until the
 * renderer advances it, so every frame is exact however slow the capture is.
 */
const CLOCK = String.raw`
(() => {
  let now = 0;
  let nextId = 1;
  const frames = new Map();
  const timers = new Map();
  const realTimeout = window.setTimeout.bind(window);
  const born = new WeakMap();
  performance.now = () => now;
  window.requestAnimationFrame = (callback) => { const id = nextId++; frames.set(id, callback); return id; };
  window.cancelAnimationFrame = (id) => frames.delete(id);
  // Delayed timers follow the film clock; zero-delay ones stay real (React).
  window.setTimeout = (callback, delay = 0, ...rest) => {
    if (!(delay > 16)) return realTimeout(callback, delay, ...rest);
    const id = 1e6 + nextId++;
    timers.set(id, { at: now + delay, run: () => callback(...rest) });
    return id;
  };
  const realClear = window.clearTimeout.bind(window);
  window.clearTimeout = (id) => (timers.has(id) ? timers.delete(id) : realClear(id));
  const settle = () => new Promise((done) => realTimeout(done, 0));
  // Every CSS animation and transition is held at its exact time on the clock.
  const syncAnimations = () => {
    for (const animation of document.getAnimations()) {
      if (!born.has(animation)) born.set(animation, now);
      animation.pause();
      animation.currentTime = Math.max(0, now - born.get(animation));
    }
  };
  window.__clock = {
    get now() { return now; },
    async advance(ms) {
      now += ms;
      for (const [id, timer] of [...timers]) if (timer.at <= now) { timers.delete(id); timer.run(); }
      const callbacks = [...frames.values()];
      frames.clear();
      callbacks.forEach((callback) => callback(now));
      await settle();
      await settle();
      syncAnimations();
      await settle();
      syncAnimations();
    },
  };
})();
`;

/* WAV of the rendered music, read from the page in pieces --------------------- */
const MUSIC_IN_PAGE = (spec) => `(async () => {
  const buffer = await window.__filmRender.renderScore(${JSON.stringify(spec)});
  const channels = buffer.numberOfChannels;
  const frames = buffer.length;
  const bytes = new Uint8Array(44 + frames * channels * 2);
  const view = new DataView(bytes.buffer);
  const text = (offset, value) => [...value].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + frames * channels * 2, true); text(8, 'WAVE');
  text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true); view.setUint32(28, buffer.sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true); view.setUint16(34, 16, true); text(36, 'data'); view.setUint32(40, frames * channels * 2, true);
  const data = [...Array(channels).keys()].map((c) => buffer.getChannelData(c));
  let offset = 44;
  for (let i = 0; i < frames; i += 1) for (let c = 0; c < channels; c += 1) {
    const sample = Math.max(-1, Math.min(1, data[c][i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true); offset += 2;
  }
  window.__musicWav = bytes;
  return bytes.length;
})()`;

const CHUNK = 3 * 1024 * 1024;
const READ_CHUNK = (start) => `(() => {
  const part = window.__musicWav.subarray(${start}, ${start + CHUNK});
  let binary = '';
  for (let i = 0; i < part.length; i += 0x8000) binary += String.fromCharCode(...part.subarray(i, i + 0x8000));
  return btoa(binary);
})()`;

/* Voice lines as SSML, with a short pause between sentences --------------- */
const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const toSsml = (text) =>
  `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-IN'>${escapeXml(text).replace(/([.!?:])\s+/g, "$1 <break time='320ms'/> ")}</speak>`;

/* Main ------------------------------------------------------------------------ */
async function main() {
  const browser = BROWSERS.find((path) => existsSync(path));
  if (!browser) throw new Error('Chrome or Edge not found. Pass --browser "path/to/chrome".');
  run('ffmpeg', ['-version']);
  if (process.platform !== 'win32') throw new Error('The voice-over uses a Windows speech voice: run this on Windows.');

  const temp = mkdtempSync(join(tmpdir(), 'overview-film-'));
  const children = [];
  let cdp;
  const cleanUp = async () => {
    cdp?.close();
    await Promise.all(
      children.map((child) => {
        if (child.exitCode !== null) return null;
        child.kill();
        return Promise.race([once(child, 'exit'), sleep(5000)]);
      }),
    );
    if (KEEP) return log(`Temporary files kept in ${temp}`);
    try {
      rmSync(temp, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      log(`Could not remove ${temp}; it is safe to delete.`);
    }
    return null;
  };

  try {
    // 1. Build and serve the site.
    if (!SKIP_BUILD) {
      log('Building the site…');
      run(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'build', '--logLevel', 'warn']);
    }
    const server = spawn(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
    children.push(server);
    const base = `http://localhost:${PORT}/`;
    await waitFor(base);

    // 2. Headless browser.
    const profile = join(temp, 'profile');
    const chrome = spawn(
      browser,
      [
        '--headless=new',
        `--remote-debugging-port=${DEBUG_PORT}`,
        `--user-data-dir=${profile}`,
        `--window-size=${WIDTH},${HEIGHT}`,
        '--hide-scrollbars',
        '--mute-audio',
        '--force-device-scale-factor=1',
        '--disable-background-timer-throttling',
        '--disable-renderer-backgrounding',
        '--no-first-run',
        '--no-default-browser-check',
        'about:blank',
      ],
      { stdio: 'ignore' },
    );
    children.push(chrome);
    await waitFor(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
    const targets = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
    const page = targets.find((target) => target.type === 'page');
    cdp = new Cdp(page.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

    const load = async () => {
      await cdp.send('Page.navigate', { url: `${base}?render-film` });
      for (let tries = 0; tries < 200; tries += 1) {
        const ready = await cdp.evaluate(`Boolean(window.__filmRender) && document.readyState === 'complete'`).catch(() => false);
        if (ready) break;
        await sleep(100);
      }
      await cdp.evaluate('document.fonts.ready.then(() => true)');
    };

    // 3. The film's script, then the voice lines.
    await load();
    const film = await cdp.evaluate('JSON.parse(JSON.stringify(window.__filmRender.film))');
    log(`Film: ${film.scenes.length} scenes, ${(film.total / 1000).toFixed(1)} s before fitting the voice.`);

    const voiceDir = join(temp, 'voice');
    const lines = film.scenes.map((scene, index) => ({ file: `line-${String(index).padStart(2, '0')}.wav`, ssml: toSsml(scene.spoken) }));
    const linesFile = join(temp, 'lines.json');
    writeFileSync(linesFile, JSON.stringify(lines), 'utf8');
    log('Recording the voice-over…');
    log(run('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(ROOT, 'scripts/film/voice.ps1'), linesFile, voiceDir, VOICE]).split(/\r?\n/)[0]);
    const voiceMs = lines.map((line) => Math.round(probeSeconds(join(voiceDir, line.file)) * 1000));

    // Each scene lasts at least as long as its line, plus a breath.
    const durations = film.scenes.map((scene, index) => {
      const fitted = Math.max(scene.duration, scene.voiceAt + voiceMs[index] + 900);
      return index === film.scenes.length - 1 ? fitted + 1500 : fitted;
    });

    // 4. Reload with the fitted timeline and the frame-by-frame clock.
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__FILM_RENDER__ = ${JSON.stringify({ durations })};\n${CLOCK}` });
    await load();
    const timeline = await cdp.evaluate('JSON.parse(JSON.stringify(window.__filmRender.film))');
    const total = LIMIT > 0 ? Math.min(timeline.total, (FROM + LIMIT) * 1000) : timeline.total;
    const seconds = total / 1000;
    log(`Timeline: ${seconds.toFixed(1)} s at ${WIDTH}×${HEIGHT}, ${FPS} fps.`);
    log(`Chapters: ${timeline.scenes.map((scene) => `${scene.chapter} ${(scene.start / 1000).toFixed(1)}s`).join(' · ')}`);

    // 5. Music, rendered offline in the page with the same score.
    if (FROM > 0) log('Preview from a later point: no audio.');
    else log('Rendering the music…');
    const speech = timeline.scenes.map((scene, index) => [(scene.start + scene.voiceAt) / 1000, (scene.start + scene.voiceAt + voiceMs[index]) / 1000]);
    const size = FROM > 0 ? 0 : await cdp.evaluate(
      MUSIC_IN_PAGE({
        seconds: seconds + 0.5,
        scenes: timeline.scenes.map((scene) => scene.start / 1000),
        reveals: timeline.scenes.filter((scene) => scene.contentAt).map((scene) => (scene.start + scene.contentAt) / 1000),
        speech,
      }),
    );
    const parts = [];
    for (let start = 0; start < size; start += CHUNK) parts.push(Buffer.from(await cdp.evaluate(READ_CHUNK(start)), 'base64'));
    const musicFile = join(temp, 'music.wav');
    writeFileSync(musicFile, Buffer.concat(parts));

    // 6. Frames → ffmpeg (video only), with a fade to dark at the end.
    const videoFile = join(temp, 'video.mp4');
    const frameCount = Math.ceil(seconds * FPS);
    const firstFrame = Math.min(frameCount - 1, Math.round(FROM * FPS));
    const encoder = spawn(
      'ffmpeg',
      [
        '-y', '-loglevel', 'error',
        '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
        '-vf', FROM > 0 ? 'null' : `fade=t=out:st=${Math.max(0, seconds - 1.2).toFixed(2)}:d=1.2`,
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS),
        videoFile,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    const step = 1000 / FPS;
    const startedAt = Date.now();
    log(`Capturing ${frameCount} frames…`);
    for (let frame = 0; frame < frameCount; frame += 1) {
      if (frame > 0) await cdp.evaluate(`window.__clock.advance(${step})`);
      else await cdp.evaluate('window.__clock.advance(0)');
      if (frame < firstFrame) continue; // fast-forward to --from
      const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94, optimizeForSpeed: false });
      if (!encoder.stdin.write(Buffer.from(shot.data, 'base64'))) await once(encoder.stdin, 'drain');
      if (frame % (FPS * 5) === 0) {
        const elapsed = (Date.now() - startedAt) / 1000;
        log(`  ${(frame / FPS).toFixed(0)} s / ${seconds.toFixed(0)} s  (${elapsed.toFixed(0)} s elapsed)`);
      }
    }
    encoder.stdin.end();
    const [code] = await once(encoder, 'close');
    if (code !== 0) throw new Error(`ffmpeg (video) exited with ${code}`);

    if (FROM > 0) {
      mkdirSync(dirname(OUT), { recursive: true });
      run('ffmpeg', ['-y', '-loglevel', 'error', '-i', videoFile, '-c', 'copy', '-movflags', '+faststart', OUT]);
      log(`Preview done: ${OUT}`);
      return;
    }

    // 7. Voice + music → final MP4.
    log('Mixing the audio and writing the MP4…');
    mkdirSync(dirname(OUT), { recursive: true });
    const inputs = ['-i', videoFile, '-i', musicFile];
    const voiced = timeline.scenes.map((scene, index) => ({ file: join(voiceDir, lines[index].file), at: scene.start + scene.voiceAt })).filter((line) => line.at < total);
    voiced.forEach((line) => inputs.push('-i', line.file));
    const voiceChains = voiced.map((line, index) => `[${index + 2}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=80,adelay=${Math.round(line.at)}|${Math.round(line.at)},volume=1.15[v${index}]`);
    const mixInputs = ['[m]', ...voiced.map((_, index) => `[v${index}]`)].join('');
    const filter = [
      `[1:a]aresample=48000,volume=0.9[m]`,
      ...voiceChains,
      `${mixInputs}amix=inputs=${voiced.length + 1}:normalize=0:dropout_transition=0,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,afade=t=out:st=${Math.max(0, seconds - 1.2).toFixed(2)}:d=1.2[a]`,
    ].join(';');
    run('ffmpeg', [
      '-y', '-loglevel', 'error', ...inputs,
      '-filter_complex', filter,
      '-map', '0:v', '-map', '[a]',
      '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      '-t', seconds.toFixed(3),
      '-movflags', '+faststart',
      '-metadata', 'title=Overview film',
      OUT,
    ]);
    log(`Done: ${OUT} (${probeSeconds(OUT).toFixed(1)} s)`);
  } finally {
    await cleanUp();
  }
}

main().catch((error) => {
  console.error('[render-film]', error.message);
  process.exit(1);
});

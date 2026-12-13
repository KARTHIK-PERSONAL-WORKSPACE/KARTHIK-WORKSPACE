import { experienceDuration, formatMonthYear } from "./date";

const WORDS_PER_SECOND = 2.3; // a calm, clear narration pace, with short pauses
const LEAD_IN = 1.2; // seconds before the voice starts in each scene
const TAIL = 1.4; // seconds of picture after the line ends
const MIN_SCENE = 6;
// Chapters that open on a title card: the card plays first, then shrinks
// into a dot that reveals the scene. The voice starts during the card.
export const STATEMENT_MS = 2800; // the whole card, in and out
export const STATEMENT_OUT_MS = 750; // the closing wipe, at the end of the card
const STATEMENT_VOICE_AT = 0.9;
const STATEMENT_BREATH = 0.8; // extra seconds so the scene is not rushed

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** "1 year and 7 months", for captions and the voice alike. */
function spokenDuration(duration) {
  if (!duration) return null;
  const parts = [];
  if (duration.years) parts.push(plural(duration.years, "year"));
  if (duration.months || !duration.years)
    parts.push(plural(duration.months, "month"));
  return parts.join(" and ");
}

/** Facts the script may use, worked out from the data. */
export function showreelFacts({ profile, projects, skills, contributions }) {
  const projectsLabel =
    profile.metrics?.projectsLabel || String(projects.length);
  const projectsMatch = String(projectsLabel).match(/^(\d+)\+$/);
  const groups = skills.filter((group) => group.technologies.length);

  return {
    name: profile.name,
    firstName: String(profile.name ?? '').trim().split(/\s+/)[0],
    designation: profile.designation,
    organization: profile.organization,
    workMode: String(profile.workMode ?? "").toLowerCase(),
    location: String(profile.location ?? "").split(",")[0],
    since: formatMonthYear(profile.joiningDate) ?? profile.joiningDate,
    experience:
      spokenDuration(experienceDuration(profile.joiningDate)) ?? "my time here",
    projects: projectsLabel,
    // "20+" reads as "more than 20" when spoken.
    projectsSpoken: projectsMatch
      ? `more than ${projectsMatch[1]}`
      : projectsLabel,
    live: String(projects.filter((project) => project.live).length),
    notLive: String(projects.filter((project) => !project.live).length),
    domains: String(groups.length),
    technologies: String(
      groups.reduce((sum, group) => sum + group.technologies.length, 0),
    ),
    responsibilities: String(contributions.length),
  };
}

const fill = (template, facts, spoken) =>
  template.replace(/\{(\w+)\}/g, (match, key) => {
    const value =
      spoken && facts[`${key}Spoken`] ? facts[`${key}Spoken`] : facts[key];
    return value ?? match;
  });

/** The film: scenes with caption, spoken line, start time and length (ms). */
export function buildShowreel(script, facts) {
  let start = 0;
  const scenes = script.scenes.map((scene) => {
    const caption = fill(scene.narration, facts, false);
    const words = caption.split(/\s+/).filter(Boolean).length;
    const hasCard = Boolean(scene.statement);
    const voiceAt = hasCard ? STATEMENT_VOICE_AT : LEAD_IN;
    const seconds = hasCard
      ? Math.max(
          MIN_SCENE + STATEMENT_MS / 1000,
          voiceAt +
            words / WORDS_PER_SECOND +
            TAIL +
            STATEMENT_BREATH +
            (scene.hold ?? 0),
        )
      : Math.max(
          MIN_SCENE,
          voiceAt + words / WORDS_PER_SECOND + TAIL + (scene.hold ?? 0),
        );
    const duration = Math.round(seconds * 1000);
    const entry = {
      ...scene,
      caption,
      spoken: fill(scene.narration, facts, true),
      statement: hasCard ? fill(scene.statement, facts, false) : null,
      // When the scene itself appears (ms): as the card starts to close.
      contentAt: hasCard ? STATEMENT_MS - STATEMENT_OUT_MS : 0,
      start,
      duration,
      voiceAt: voiceAt * 1000,
    };
    start += duration;
    return entry;
  });
  return { title: script.title, scenes, total: start };
}

/**
 * The same film with new scene lengths (ms), used when rendering the MP4:
 * there each scene is stretched to fit its recorded voice line.
 */
export function retimeShowreel(film, durations) {
  if (!Array.isArray(durations) || durations.length !== film.scenes.length) return film;
  let start = 0;
  const scenes = film.scenes.map((scene, index) => {
    const duration = Math.max(scene.duration, Math.round(Number(durations[index]) || 0));
    const entry = { ...scene, start, duration };
    start += duration;
    return entry;
  });
  return { ...film, scenes, total: start };
}

/** "1:05" */
export const formatClock = (ms) => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

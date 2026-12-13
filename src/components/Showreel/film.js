import { contributions, profile, projects, skills } from '../../data';
import showreel from '../../data/showreel';
import { buildShowreel, retimeShowreel, showreelFacts } from '../../utils/showreel';

/** The overview film, built once from the data: facts, scenes and timings. */
export const facts = showreelFacts({ profile, projects, skills, contributions });
const built = buildShowreel(showreel, facts);

/** Set by the MP4 renderer (scripts/render-film): scene lengths fitted to the recorded voice. */
const renderTimes = typeof window !== 'undefined' ? window.__FILM_RENDER__?.durations : null;

export const film = renderTimes ? retimeShowreel(built, renderTimes) : built;

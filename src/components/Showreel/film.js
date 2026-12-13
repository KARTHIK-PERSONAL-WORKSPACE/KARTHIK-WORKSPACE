import { contributions, profile, projects, skills } from '../../data';
import showreel from '../../data/showreel';
import { buildShowreel, showreelFacts } from '../../utils/showreel';

/** The overview film, built once from the data: facts, scenes and timings. */
export const facts = showreelFacts({ profile, projects, skills, contributions });
export const film = buildShowreel(showreel, facts);

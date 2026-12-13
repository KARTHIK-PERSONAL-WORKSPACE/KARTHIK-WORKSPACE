/**
 * Single entry point for portfolio content. Raw data files stay plain and
 * editable; this module normalises them once at load time so components
 * receive a consistent, fully-populated shape.
 */
import { buildCategoryIndex, buildStatusIndex, collectTechnologies, normalizeProject } from '../utils/projects';
import { buildOverviewMetrics } from '../utils/metrics';
import { brand } from './brand';
import rawCategories from './categories';
import contributions, { contributionStages } from './contributions';
import { evidenceTypes } from './evidence';
import fieldActivities from './fieldActivities';
import navigation from './navigation';
import profile from './profile';
import rawProjects from './projects';
import skills from './skills';
import statuses from './statuses';
import timeline from './timeline';

const categoriesById = new Map(rawCategories.map((category) => [category.id, category]));

const projects = rawProjects.map((raw, index) =>
  normalizeProject(raw, index, { categoriesById, statuses }),
);

const categories = buildCategoryIndex(rawCategories, projects);
const projectTechnologies = collectTechnologies(projects);
const statusIndex = buildStatusIndex(statuses, projects);
const metrics = buildOverviewMetrics({ profile, projects, categories, skills, contributions });
const evidenceTypeById = Object.fromEntries(evidenceTypes.map((type) => [type.id, type]));

export {
  brand,
  categories,
  contributions,
  contributionStages,
  evidenceTypeById,
  fieldActivities,
  metrics,
  navigation,
  profile,
  projects,
  projectTechnologies,
  skills,
  statusIndex,
  timeline,
};

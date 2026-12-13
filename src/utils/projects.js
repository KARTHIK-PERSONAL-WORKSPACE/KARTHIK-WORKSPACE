import { UNASSIGNED_CATEGORY } from '../data/categories';
import { DEFAULT_STATUS } from '../data/statuses';
import { normalizeEvidenceItem } from './evidence';
import { hasContent } from './placeholder';
import { normalizeText } from './search';

const PLACEHOLDER = {
  role: '[My role]',
  summary: '[Short summary of my contribution]',
  period: '[Period]',
  overview: '[Project overview]',
  objective: '[Business objective]',
  outcome: '[Outcome]',
};

/**
 * Cover image URL. Accepts an https:// link or a path inside public/projects/
 * (e.g. 'project-01/cover.webp'). Anything else yields '' (no cover).
 */
export function resolveCover(cover) {
  if (typeof cover !== 'string' || !cover.trim()) return '';
  const value = cover.trim();
  if (/^https:\/\//i.test(value)) return value;
  if (value.includes('..') || value.startsWith('/') || /^[a-z]+:/i.test(value)) return '';
  return `${import.meta.env.BASE_URL}projects/${value.split('/').map(encodeURIComponent).join('/')}`;
}

/**
 * Live application: an absolute https:// link, or `inUse: true` for an
 * application that is live and in use but has no public link to share.
 */
export function resolveLive(live) {
  const url = typeof live?.url === 'string' ? live.url.trim() : '';
  const note = typeof live?.note === 'string' ? live.note : '';
  if (/^https:\/\/[^\s]+$/i.test(url)) return { url, note };
  if (live?.inUse === true) return { url: '', note };
  return null;
}

const toList = (value) => (Array.isArray(value) ? value.filter(hasContent) : []);

/**
 * Turns a raw project entry into the shape every component relies on:
 * defaults for missing fields, resolved category/status objects, normalised
 * evidence and a precomputed search string.
 */
export function normalizeProject(raw, index, { categoriesById, statuses }) {
  const category = categoriesById.get(raw.category) ?? UNASSIGNED_CATEGORY;
  const statusKey = statuses[raw.status] ? raw.status : DEFAULT_STATUS;

  const project = {
    ...PLACEHOLDER,
    tagline: '',
    source: '',
    ...raw,
    number: String(index + 1).padStart(2, '0'),
    category,
    status: { id: statusKey, ...statuses[statusKey] },
    verified: raw.verified === true,
    featured: raw.featured === true,
    responsibilities: toList(raw.responsibilities),
    contributions: toList(raw.contributions),
    technologies: toList(raw.technologies),
    deliverables: toList(raw.deliverables),
    challenges: toList(raw.challenges),
    coverUrl: resolveCover(raw.cover),
    live: resolveLive(raw.live),
  };

  project.evidence = (raw.evidence ?? []).map((item, i) => normalizeEvidenceItem(item, i, project));
  project.availableEvidenceCount = project.evidence.filter((item) => item.isAvailable).length;
  project.searchText = normalizeText(
    [
      project.number,
      project.name,
      project.tagline,
      project.role,
      project.summary,
      project.overview,
      category.label,
      project.status.label,
      ...project.technologies,
      ...project.responsibilities,
      ...project.contributions,
    ].join(' '),
  );

  return project;
}

/** Category list with project counts, including "Unassigned" only if used. */
export function buildCategoryIndex(categories, projects) {
  const counts = projects.reduce((map, { category }) => {
    map.set(category.id, (map.get(category.id) ?? 0) + 1);
    return map;
  }, new Map());

  const withUnassigned = counts.has(UNASSIGNED_CATEGORY.id)
    ? [...categories, UNASSIGNED_CATEGORY]
    : categories;

  return withUnassigned.map((category) => ({ ...category, count: counts.get(category.id) ?? 0 }));
}

/** Sorted, de-duplicated technologies used across all projects. */
export function collectTechnologies(projects) {
  const unique = new Set(projects.flatMap((project) => project.technologies));
  return [...unique].sort((a, b) => a.localeCompare(b));
}

/** Statuses actually used by projects, with counts, in data order. */
export function buildStatusIndex(statuses, projects) {
  return Object.entries(statuses)
    .map(([id, status]) => ({ id, ...status, count: projects.filter((p) => p.status.id === id).length }))
    .filter((status) => status.count > 0);
}

const SORT_VALUE = {
  number: (project) => project.number,
  name: (project) => project.name,
  role: (project) => project.role,
  category: (project) => project.category.label,
  status: (project) => project.status.label,
};

/**
 * Comparator for table sorting. `direction` is 1 (asc) or -1 (desc);
 * placeholder values sort last in both directions.
 */
export function compareProjects(a, b, key, direction = 1) {
  const read = SORT_VALUE[key] ?? SORT_VALUE.number;
  const left = read(a);
  const right = read(b);
  const leftEmpty = !hasContent(left);
  const rightEmpty = !hasContent(right);
  if (leftEmpty !== rightEmpty) return leftEmpty ? 1 : -1;
  return direction * String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' });
}

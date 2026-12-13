import { experienceDuration, formatDuration, formatMonthYear } from './date';
import { hasContent } from './placeholder';

/**
 * Overview metrics derived strictly from the data files — no invented figures.
 * Each entry: { id, value, label, caption }.
 */
export function buildOverviewMetrics({ profile, projects, categories, skills, contributions }) {
  const usedCategories = categories.filter((category) => category.count > 0 && category.id !== 'unassigned');
  const liveProjects = projects.filter((project) => project.live).length;
  const duration = formatDuration(experienceDuration(profile.joiningDate));

  return [
    {
      id: 'projects',
      value: profile.metrics?.projectsLabel || String(projects.length),
      label: 'Projects',
      caption: `${liveProjects} live · ${projects.length} listed`,
    },
    {
      id: 'period',
      value: duration ?? '[Duration]',
      label: 'Experience period',
      caption: hasContent(profile.joiningDate)
        ? `Since ${formatMonthYear(profile.joiningDate)}`
        : `Since ${profile.joiningDate}`,
    },
    {
      id: 'domains',
      value: String(skills.filter((group) => group.technologies.length).length),
      label: 'Technical domains',
      caption: `Across ${usedCategories.length} project categories`,
    },
    {
      id: 'responsibilities',
      value: String(contributions.length),
      label: 'Responsibilities handled',
      caption: 'Beyond core development',
    },
  ];
}

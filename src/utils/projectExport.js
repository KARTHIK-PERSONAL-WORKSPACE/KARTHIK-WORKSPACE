import { toCsv } from './csv';
import { hasContent } from './placeholder';

// Placeholders export as empty cells so the sheet holds verified data only.
const clean = (value) => (hasContent(value) ? value : '');

const COLUMNS = [
  { label: 'No.', value: (project) => project.number },
  { label: 'Project', value: (project) => clean(project.name) },
  { label: 'Description', value: (project) => clean(project.tagline) },
  { label: 'My role', value: (project) => clean(project.role) },
  { label: 'Category', value: (project) => project.category.label },
  { label: 'Status', value: (project) => project.status.label },
  { label: 'Key project', value: (project) => (project.featured ? 'Yes' : '') },
  { label: 'Technologies', value: (project) => project.technologies.join('; ') },
];

/** CSV of the given projects, in the order shown. */
export const projectsToCsv = (projects) => toCsv(projects, COLUMNS);

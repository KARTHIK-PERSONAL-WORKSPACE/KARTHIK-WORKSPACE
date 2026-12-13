/**
 * Project statuses. `tone` maps to a muted colour pair in the theme:
 * accent | success | warning | neutral.
 */
const statuses = {
  production: { label: 'In production', tone: 'success' },
  ongoing: { label: 'Ongoing', tone: 'accent' },
  completed: { label: 'Completed', tone: 'success' },
  maintenance: { label: 'Maintenance', tone: 'accent' },
  'on-hold': { label: 'On hold', tone: 'warning' },
  tbc: { label: 'To confirm', tone: 'neutral' },
};

export const DEFAULT_STATUS = 'tbc';

export default statuses;

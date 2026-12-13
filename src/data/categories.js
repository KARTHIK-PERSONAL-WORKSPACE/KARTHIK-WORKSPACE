/**
 * Project categories. Editable: add, rename or remove entries freely.
 * Projects reference a category by `id`; an unknown or empty id falls back
 * to the "Unassigned" bucket so nothing disappears from the directory.
 * `icon` is a key from components/common/iconRegistry.js.
 */
const categories = [
  { id: 'software', label: 'Software & Web Application Development', short: 'Web Applications', icon: 'software' },
  { id: 'monitoring', label: 'Real-time Monitoring & IoT', short: 'Monitoring & IoT', icon: 'monitoring' },
  { id: 'ai', label: 'AI & Intelligent Systems', short: 'AI Systems', icon: 'ai' },
  { id: 'infrastructure', label: 'Infrastructure & DevOps', short: 'Infrastructure', icon: 'server' },
  { id: 'integration', label: 'Enterprise Integration', short: 'Integration', icon: 'integration' },
  { id: 'engineering', label: 'Engineering & Digital Twin', short: 'Digital Twin', icon: 'engineering' },
  { id: 'other', label: 'Testing, Research & Other Initiatives', short: 'Other Initiatives', icon: 'research' },
];

export const UNASSIGNED_CATEGORY = {
  id: 'unassigned',
  label: 'Category to be assigned',
  short: 'Unassigned',
  icon: 'unassigned',
};

export default categories;

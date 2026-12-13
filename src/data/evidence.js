/**
 * Evidence types used by the per-project evidence list in the detail drawer.
 *
 * Evidence lives on each project in data/projects.js. An item is treated as
 * available only when it has a real `url` (https://…) or a `file` placed in
 * public/evidence/. Items without either show as "link pending", never as
 * broken links.
 */
export const evidenceTypes = [
  { id: 'screenshot', label: 'Project screenshots', icon: 'screenshot' },
  { id: 'repository', label: 'Repositories', icon: 'repository' },
  { id: 'commit', label: 'Commits', icon: 'commit' },
  { id: 'pull-request', label: 'Pull requests', icon: 'pullRequest' },
  { id: 'document', label: 'Technical documents', icon: 'documentation' },
  { id: 'test-report', label: 'Test reports', icon: 'testReport' },
  { id: 'installation', label: 'Installation records', icon: 'installation' },
  { id: 'video', label: 'Demonstration videos', icon: 'video' },
  { id: 'build', label: 'Application builds', icon: 'build' },
];


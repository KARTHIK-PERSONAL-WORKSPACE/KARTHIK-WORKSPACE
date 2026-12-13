/**
 * Organizational contributions beyond core development.
 * Describe the responsibility and its scope, not inflated achievements.
 * `icon` is a key from components/common/iconRegistry.js.
 * `stage` is one of the stages below. The page draws a simple tree: stages as
 * branches, responsibilities beneath; descriptions show in print and on hover.
 */
export const contributionStages = [
  { id: 'plan', title: 'Plan', icon: 'requirements', summary: 'Understand the need and choose the approach.' },
  { id: 'deliver', title: 'Build & deliver', icon: 'ownership', summary: 'Own the work through to release.' },
  { id: 'coordinate', title: 'Coordinate', icon: 'team', summary: 'Keep clients, developers and records aligned.' },
];

const contributions = [
  {
    id: 'ownership',
    stage: 'deliver',
    title: 'End-to-end feature ownership',
    icon: 'ownership',
    description: 'Taking features from requirement through design, build, deployment and support.',
  },
  {
    id: 'requirements',
    stage: 'plan',
    title: 'Requirement analysis & solution design',
    icon: 'requirements',
    description: 'Turning business needs into technical designs and tasks that can be built.',
  },
  {
    id: 'client-communication',
    stage: 'coordinate',
    title: 'Client & stakeholder communication',
    icon: 'communication',
    description: 'Discussing requirements, progress and issues with clients and internal stakeholders.',
  },
  {
    id: 'team-coordination',
    stage: 'coordinate',
    title: 'Team & developer coordination',
    icon: 'team',
    description: 'Lining up tasks and progress across developers working on shared projects.',
  },
  {
    id: 'code-review',
    stage: 'deliver',
    title: 'Code review & mentoring',
    icon: 'codeReview',
    description: 'Reviewing code and supporting teammates on implementation questions.',
  },
  {
    id: 'agile',
    stage: 'deliver',
    title: 'Agile / Scrum delivery',
    icon: 'planning',
    description: 'Planning, sequencing and delivering work in iterative cycles.',
  },
  {
    id: 'documentation',
    stage: 'coordinate',
    title: 'Technical documentation',
    icon: 'documentation',
    description: 'Preparing technical documents, setup notes and handover material.',
  },
  {
    id: 'research',
    stage: 'plan',
    title: 'Technical research',
    icon: 'research',
    description: 'Evaluating tools and approaches before implementation.',
  },
];

export default contributions;

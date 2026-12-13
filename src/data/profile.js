/**
 * Personal profile.
 *
 * Scope: work at SNR Edatas Private Limited, from the joining date
 * (May 2025) to the present. Source: resume, December 2026.
 *
 * Convention used across all data files:
 *   Any text wrapped in [square brackets] is a PLACEHOLDER. The UI renders it
 *   in a muted italic style so it is never mistaken for verified content.
 */
const profile = {
  name: 'Karthik Damanellore',
  designation: 'Full Stack Developer',
  organization: 'SNR Edatas Private Limited',
  workMode: 'Onsite',
  location: 'Hyderabad, India',
  domain: 'Full-stack web, mobile & GenAI applications',
  documentTitle: 'Professional Experience & Project Contributions',

  // Areas of expertise, shown in the opening as a grid. Layers group them,
  // from the interfaces people use down to the infrastructure. Selecting an area opens
  // a short overview built from data/skills.js (`skills` is a skill group id)
  // and the projects that use those technologies.
  // `layer` is an id from `expertiseLayers`; `icon` is a key from
  // components/common/iconRegistry.js.
  expertiseLayers: [
    { id: 'interface', label: 'Interface', note: 'What people see and use, on the web and on phones.' },
    { id: 'intelligence', label: 'Intelligence', note: 'AI features built into the products.' },
    { id: 'services', label: 'Services', note: 'The APIs and logic behind the screens.' },
    { id: 'data', label: 'Data', note: 'Where information is stored and queried.' },
    { id: 'infrastructure', label: 'Infrastructure', note: 'Where the systems run and how they ship.' },
  ],
  expertise: [
    { id: 'web', layer: 'interface', skills: 'frontend', label: 'Web', detail: 'React · Next.js · TypeScript', icon: 'frontend' },
    { id: 'mobile', layer: 'interface', skills: 'mobile', label: 'Mobile', detail: 'React Native · Expo · Flutter', icon: 'mobile' },
    { id: 'ai', layer: 'intelligence', skills: 'ai-video', label: 'AI', detail: 'OpenAI · LangChain · RAG', icon: 'ai' },
    { id: 'backend', layer: 'services', skills: 'backend', label: 'Backend', detail: 'Node.js · FastAPI · WebSockets', icon: 'backend' },
    { id: 'database', layer: 'data', skills: 'data', label: 'Database', detail: 'PostgreSQL · Redis · MongoDB', icon: 'database' },
    { id: 'cloud', layer: 'infrastructure', skills: 'cloud', label: 'Cloud', detail: 'AWS · Azure · GCP · Docker', icon: 'cloud' },
  ],

  // ISO 'YYYY-MM' enables the computed experience period.
  joiningDate: '2025-05',

  introduction:
    'A consolidated overview of my professional journey, project involvement, technical exposure and contributions across development, engineering and organizational activities.',

  // Optional overrides for the overview strip. Leave null to derive from data.
  metrics: {
    projectsLabel: '20+',
  },

  // Why the projects without a live link are not live yet. Shown in the
  // Projects overview and the overview film.
  notLiveReasons: [
    { id: 'testing', label: 'In testing', icon: 'testing' },
    { id: 'cloud', label: 'Cloud and infrastructure being arranged', icon: 'cloud' },
    { id: 'local', label: 'Running on local workstation setups', icon: 'server' },
  ],
};

export default profile;

/**
 * Technical exposure, grouped by actual work area (sources: resume and the
 * GitHub project export, Dec 2026).
 * `icon` is a key from components/common/iconRegistry.js.
 * Add technologies as plain strings, with no ratings or percentages.
 *
 * Use the same spelling as in data/projects.js: a technology that also
 * appears on a project becomes clickable and filters the project directory.
 */
const skills = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'frontend',
    description: 'Dashboards, interfaces and reusable component systems.',
    technologies: [
      'React.js',
      'Next.js',
      'Vite',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux',
      'Tailwind CSS',
      'Material UI',
      'HTML5',
      'CSS3',
      'Figma',
      'Ant Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'backend',
    description: 'REST services, real-time messaging and application logic.',
    technologies: ['Node.js', 'Express.js', 'NestJS', 'Python FastAPI', 'REST APIs', 'WebSockets', 'WebRTC'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: 'mobile',
    description: 'Cross-platform mobile apps for field and operational teams, built with React Native and Expo, and with Flutter.',
    technologies: ['React Native', 'Expo', 'Expo Go', 'Flutter', 'Android (Java)', 'Capacitor'],
  },
  {
    id: 'ai-video',
    title: 'AI & Video Analytics',
    icon: 'ai',
    description: 'GenAI assistants, computer-vision alerts and predictive models.',
    technologies: [
      'OpenAI API',
      'LangChain',
      'LLM chatbots',
      'RAG pipelines',
      'Prompt engineering',
      'Ollama',
      'Google Gemini',
      'Qdrant',
      'Computer-vision inference',
      'YOLO',
      'OpenCV',
      'MediaMTX',
      'CUDA',
      'HLS video streaming',
      'Predictive risk scoring',
    ],
  },
  {
    id: 'data',
    title: 'Database & Integration',
    icon: 'database',
    description: 'Relational and NoSQL data layers, caching and system integration.',
    technologies: ['PostgreSQL', 'Redis', 'MongoDB', 'MySQL', 'pgvector'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'cloud',
    description: 'Containerised delivery across multiple cloud providers.',
    technologies: ['AWS', 'Microsoft Azure', 'GCP Cloud Run', 'Docker', 'CI/CD', 'GitHub Actions', 'Git', 'GitHub'],
  },
  {
    id: 'linux',
    title: 'Infrastructure & Linux',
    icon: 'server',
    description: 'Server setup, configuration and remote access.',
    technologies: ['Linux', 'nginx'],
  },
  {
    id: '3d',
    title: '3D Visualization',
    icon: 'threeD',
    description: 'Spatial and digital-twin visualisation, now including work with NVIDIA Omniverse.',
    technologies: ['Three.js', 'NVIDIA Omniverse'],
  },
  {
    id: 'testing',
    title: 'Testing & Troubleshooting',
    icon: 'testing',
    description: 'API verification, diagnostics and issue resolution.',
    technologies: ['Postman', 'Vitest', 'pytest', 'Playwright'],
  },
  {
    id: 'docs',
    title: 'Technical Documentation',
    icon: 'documentation',
    description: 'Specifications, guides and installation records.',
    technologies: [],
  },
];

export default skills;

/**
 * Professional journey at SNR Edatas, in chronological order.
 * Dates are free text (e.g. 'Aug 2025'), taken from the project periods in
 * data/projects.js.
 * `tag` is a short scope line shown beside the number (two or three words);
 * `points` are the short bullet points of what each step covered.
 * Mark the latest milestone with `current: true`. On wide screens the cards
 * rise step by step from the first milestone to the latest.
 */
const timeline = [
  {
    id: 'joining',
    period: 'May 2025',
    title: 'Joined SNR Edatas',
    tag: 'Onsite · Frontend',
    points: [
      'Software Engineer (Frontend Developer)',
      'Onsite in Hyderabad',
    ],
  },
  {
    id: 'early-projects',
    period: 'May — Aug 2025',
    title: 'Early project involvement',
    tag: 'Frontend · Dashboards',
    points: [
      'The first VMS dashboard',
      'The company website',
      'AI surveillance demo dashboards',
      'Ashramam VMS and NMS frontends',
    ],
  },
  {
    id: 'expanded-scope',
    period: 'Oct 2025 — Mar 2026',
    title: 'Expanded technical responsibilities',
    tag: 'Web · Mobile · Cloud',
    points: [
      'Election VMS',
      'Booth readiness survey',
      'Operator apps',
      'Web, mobile, backend and Azure deployment',
    ],
  },
  {
    id: 'multiple-projects',
    period: 'Dec 2025 — Nov 2026',
    title: 'Multiple project ownership',
    tag: 'Microservices · AI',
    points: [
      'Invex IMS microservices and AI assistant',
      'SNR IoTHub and BidNova',
      'SNR AI Studio',
      'VSVP Live Count',
    ],
  },
  {
    id: 'current',
    period: 'Present',
    title: 'Current responsibilities',
    tag: 'Full stack · Mobile · GenAI',
    points: [
      'Full-stack web and mobile delivery',
      'React Native, Expo and Flutter apps',
      'GenAI integration',
      'Now working with NVIDIA Omniverse',
      'Cross-team coordination',
    ],
    current: true,
  },
];

export default timeline;

/**
 * Overview film: the script for the short full-screen film opened from
 * "At a glance". Each scene has a narration line that is spoken (voice-over)
 * and shown as a caption. Keep every line factual: it is built from the same
 * data as the page.
 *
 * Words in {braces} are filled in from the data when the film is built:
 *   {name} {designation} {organization} {workMode} {location}
 *   {since} {experience} {projects} {live} {notLive} {domains}
 *   {technologies} {responsibilities}
 *
 * The film opens with a self-introduction. The company is shown by its logo,
 * so the narration does not need to name it.
 *
 * `scene` picks the visual (components/Showreel/scenes). Durations are
 * worked out from the narration length; `hold` adds extra seconds.
 */
const showreel = {
  title: 'Overview film',
  scenes: [
    {
      id: 'intro',
      scene: 'intro',
      chapter: 'Opening',
      narration: "Hi, I'm {name}, a {designation}. This is my professional journey, from {since} to today.",
      hold: 1.5,
    },
    {
      id: 'profile',
      scene: 'profile',
      chapter: 'Profile',
      narration: 'I work {workMode} in {location}, building full-stack web, mobile and GenAI applications.',
    },
    {
      id: 'glance',
      scene: 'glance',
      chapter: 'At a glance',
      narration:
        'In {experience}, I have worked on {projects} projects, {live} of them live, across {domains} technical domains.',
    },
    {
      id: 'journey',
      scene: 'journey',
      chapter: 'Journey',
      narration:
        'I joined as a frontend developer and grew step by step: dashboards and websites, then election products across web, mobile and cloud, then microservices and AI, and now full-stack web, mobile and GenAI delivery.',
    },
    {
      id: 'expertise',
      scene: 'expertise',
      chapter: 'Expertise',
      narration: 'My work covers the whole stack: web and mobile interfaces, AI, backend services, databases and the cloud.',
    },
    {
      id: 'projects',
      scene: 'projects',
      chapter: 'Projects',
      narration:
        '{live} applications are live today, from a 3D digital twin for railway stations to inventory, visitor and certificate systems. The other {notLive} are in testing, waiting on cloud and infrastructure setup, or running on local workstations.',
      hold: 1.5,
    },
    {
      id: 'technologies',
      scene: 'technologies',
      chapter: 'Technologies',
      narration:
        '{technologies} technologies across {domains} areas: from React and React Native to LangChain and Docker, and now NVIDIA Omniverse.',
      hold: 1,
    },
    {
      id: 'contributions',
      scene: 'contributions',
      chapter: 'Beyond code',
      narration:
        'Beyond code, I handle {responsibilities} responsibilities: planning the work, delivering it end to end, and coordinating with clients and the team.',
    },
    {
      id: 'outro',
      scene: 'outro',
      chapter: 'Thank you',
      narration: 'Thank you for watching. Every project is covered in detail in the full portfolio.',
      hold: 3,
    },
  ],
};

export default showreel;

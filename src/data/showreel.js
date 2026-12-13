/**
 * Overview film: the script for the short full-screen film opened from
 * "At a glance". Each scene has a narration line that is spoken (voice-over)
 * and shown as a caption. Keep every line factual: it is built from the same
 * data as the page.
 *
 * Words in {braces} are filled in from the data when the film is built:
 *   {name} {firstName} {designation} {organization} {workMode} {location}
 *   {since} {experience} {projects} {live} {notLive} {domains}
 *   {technologies} {responsibilities}
 *
 * The film opens with a self-introduction. The company is shown by its logo,
 * so the narration does not need to name it.
 *
 * `statement` (optional) is a short title card that opens the chapter, in
 * the style of a kinetic corporate film: a few words on a dark card, with
 * the *starred* words highlighted. It uses the same {braces} as narration.
 * `motif` picks the moving graphic behind it: orbits, dots, ticks or scatter.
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
      narration: "Hi, I'm {firstName}, a {designation}. This is my professional journey, from {since} to today.",
      hold: 1.5,
    },
    {
      id: 'profile',
      scene: 'profile',
      statement: 'Onsite in *{location}*',
      motif: 'scatter',
      chapter: 'Profile',
      narration: 'I work {workMode} in {location}, building full-stack web, mobile and GenAI applications.',
    },
    {
      id: 'glance',
      scene: 'glance',
      statement: '{experience} of *building*',
      motif: 'dots',
      chapter: 'At a glance',
      narration:
        'In {experience}, I have worked on {projects} projects, {live} of them live, across {domains} technical domains.',
    },
    {
      id: 'journey',
      scene: 'journey',
      statement: 'One step at a *time*',
      motif: 'ticks',
      chapter: 'Journey',
      narration:
        'I joined as a frontend developer and grew step by step: dashboards and websites, then election products across web, mobile and cloud, then microservices and AI, and now full-stack web, mobile and GenAI delivery.',
    },
    {
      id: 'expertise',
      scene: 'expertise',
      statement: 'Across the *whole stack*',
      motif: 'orbits',
      chapter: 'Expertise',
      narration: 'My work covers the whole stack: web and mobile interfaces, AI, backend services, databases and the cloud.',
    },
    {
      id: 'projects',
      scene: 'projects',
      statement: '{projects} projects, {live} *live*',
      motif: 'dots',
      chapter: 'Projects',
      narration:
        '{live} applications are live today, from a 3D digital twin for railway stations to network monitoring, inventory, visitor and certificate systems. The other {notLive} are in testing, waiting on cloud and infrastructure setup, or running on local workstations.',
      hold: 1.5,
    },
    {
      id: 'technologies',
      scene: 'technologies',
      statement: '{technologies} *technologies*',
      motif: 'orbits',
      chapter: 'Technologies',
      narration:
        '{technologies} technologies across {domains} areas: from React and React Native to LangChain and Docker, and now NVIDIA Omniverse.',
      hold: 1,
    },
    {
      id: 'contributions',
      scene: 'contributions',
      statement: 'Beyond the *code*',
      motif: 'scatter',
      chapter: 'Beyond code',
      narration:
        'Beyond code, I handle {responsibilities} responsibilities: planning the work, delivering it end to end, and coordinating with clients and the team.',
    },
    {
      id: 'elections',
      scene: 'elections',
      chapter: 'Election operations',
      statement: 'Around *1 lakh* cameras',
      motif: 'scatter',
      narration:
        'Beyond the projects, I coordinated the camera operation for the Tamil Nadu Assembly Elections 2026: working with the warehouse, managing the team, dispatching around one lakh cameras, packaging end to end, supporting field installation, and copying and dispatching the data to the district coordinators.',
    },
    {
      id: 'survey',
      scene: 'survey',
      chapter: 'Onsite survey',
      statement: 'Five stations, *on foot*',
      motif: 'ticks',
      narration:
        'For the Nashik Kumbh railway project, I surveyed all five stations on site with the 3D scanning team, walking each one with a satellite-based 3D scanner to collect the data for building information modelling, the 3D plans and the digital twin.',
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

/**
 * Project directory: SNR Edatas Private Limited, May 2025 to present.
 *
 * Full shape (every field optional except id and name; missing fields are
 * filled with placeholders by utils/projects.js → normalizeProject):
 *
 * {
 *   id: 'project-01',              // stable, unique, used in links (#project-01)
 *   name: 'Project name',
 *   tagline: 'Short descriptor',   // the one line under the name in the gallery
 *   cover: 'project-01/cover.webp', // image in public/projects/ (or an https:// link);
 *                                  // without one, the project's illustration is shown
 *   illustration: 'railway',       // drawing from ProjectDirectory/ProjectIllustration.jsx
 *   live: { url: 'https://…', note: 'Sign-in required' }, // live application, optional;
 *                                  // { inUse: true, note: '…' } when it is live but has no public link
 *   category: 'software',          // id from data/categories.js
 *   role: 'My role on this project',
 *   period: 'Mar 2025 — Present',
 *   status: 'ongoing',             // key from data/statuses.js
 *   featured: false,               // key project
 *   verified: false,               // true once every detail is confirmed
 *   source: '',                    // where the details come from
 *   summary: 'One or two lines on what I personally contributed.',
 *   outcome: 'One-line result.',
 *   overview: '',
 *   objective: '',                 // business objective
 *   responsibilities: [],          // my individual responsibilities
 *   contributions: [],             // key contributions
 *   technologies: [],              // use the same spelling as data/skills.js
 *   deliverables: [],
 *   challenges: [],
 *   evidence: [
 *     // type: screenshot | repository | commit | pull-request | document |
 *     //       test-report | installation | video | build
 *     // url:  full https:// link, OR  file: name placed in public/evidence/
 *     { type: 'repository', label: 'Main repository', url: 'https://…' },
 *   ],
 * }
 *
 * Source: the SNR Edatas GitHub organisations (code, READMEs and my own
 * commits), read on 11 Dec 2026, plus a repository audit of the
 * organisations and my personal account on 13 Dec 2026. Commit counts are commits authored by me on
 * each repository's default branch. Bracketed text is still to be confirmed
 * (see docs/project-collection/QUESTIONS.md). Private repositories are named
 * but not linked until sharing them is confirmed.
 */

const GITHUB = 'SNR Edatas GitHub repositories, read 11 Dec 2026';

/** A private repository: named as evidence, no link until sharing is confirmed. */
const privateRepo = (name, commits) => ({
  type: 'repository',
  label: `${name}${commits ? ` · ${commits} commits` : ''} (private)`,
  url: '',
});

/** A private repository on my personal GitHub account. */
const personalRepo = (name, commits) => ({
  type: 'repository',
  label: `${name}${commits ? ` · ${commits} commits` : ''} (private, personal account)`,
  url: '',
});

const projects = [
  {
    id: 'project-01',
    illustration: 'railway',
    name: 'Kumbh Railway Stations: CCTV Plans & 3D Digital Twin',
    live: { url: 'https://nashik-kumbh-3-d-plans-frontend.vercel.app/', note: 'Sign-in required' },
    tagline: 'CCTV planning and 3D digital twin · Nashik Kumbh 2027',
    category: 'engineering',
    status: 'ongoing',
    period: 'Dec 2026 — Present',
    featured: true,
    source: GITHUB,
    role: 'Sole developer',
    summary:
      'Built the full web application that turns railway station survey data into 2D CCTV plans, AutoCAD/PDF drawings, quantity reports and a 3D digital twin with a simulated Kumbh crowd.',
    overview:
      'A planning tool for tender BSL-N-SNT-20-2026-27 (Bhusawal Division, Central Railway) for the Nashik Simhastha Kumbh Mela 2027. It covers five stations (Nasik Road, Devlali, Odha, Kherwadi and Kasbe Sukene) and shows every camera, junction box and cable route, with region-wise quantities and comparison against the LOA.',
    objective: 'Plan and document the CCTV system for the five stations of the tender.',
    outcome:
      'CCTV plans for 5 stations covering 1,161 cameras, with junction boxes, GI poles and OFC routes, exported as DXF and A1 PDF drawings.',
    responsibilities: [
      'Designed the station data model: cameras, junction boxes, cabling, quantities and LOA comparison',
      'Built the 2D plan view, the 3D viewer and the station details screens',
      'Built the crowd simulation and the CCTV camera-view modes',
      'Produced the AutoCAD (DXF 2018) and PDF plan exports, survey-update reports and the user guide',
    ],
    contributions: [
      '3D digital twin in Three.js with a GPU-skinned crowd, pedestrian journey paths, foot crossings and railway staff',
      'Follow mode, eye-level free look, a CCTV view per camera and a post-processed realism mode',
      'Bill-of-materials "All Stations" tab with export',
      'Layered AutoCAD drawings (key plan, 1:500 sheets and schedules) to a defined layer standard',
      'Site-survey updates for Devlali, Odha, Kherwadi and Kasbe Sukene',
      'Automated user-guide screenshots and PDF guide build; unit tests in Vitest',
    ],
    technologies: ['React.js', 'Vite', 'JavaScript (ES6+)', 'Three.js', 'Rapier physics', 'Yuka', 'web-ifc', 'Zustand', 'Vitest', 'Git', 'GitHub'],
    deliverables: [
      'Web app: 2D plans, 3D twin, dashboard, details and crowd simulation',
      'CCTV plan DXF and A1 PDF for each of the 5 stations',
      'Nasik Road survey-update PDF report',
      'User guide (HTML and PDF)',
    ],
    challenges: [
      'Performance of a large animated crowd in the browser (GPU skinning, levels of detail)',
      'Turning surveyed and generated station data into accurate, layered CAD output',
      'Keeping region-wise quantities consistent with the LOA',
    ],
    evidence: [
      {
        type: 'repository',
        label: 'NASHIK-KUMBH-3D-PLANS-FRONTEND · 63 commits (public)',
        url: 'https://github.com/NASHIK-KUMBH-FRS-2D-3D-SIMULATION/NASHIK-KUMBH-3D-PLANS-FRONTEND',
      },
      { type: 'document', label: 'User guide PDF (in the repository)', url: '' },
      { type: 'document', label: 'CAD plans (in the repository)', url: '' },
    ],
  },
  {
    id: 'project-02',
    illustration: 'cameraWall',
    name: 'Election VMS',
    tagline: 'Live election surveillance platform',
    category: 'monitoring',
    status: 'tbc',
    period: 'Nov 2025 — Nov 2026',
    featured: true,
    source: GITHUB,
    role: 'Main developer: monitoring frontend, admin panel and backend',
    summary:
      'Built the monitoring web app, the admin configuration panel and large parts of the FastAPI backend (recording, MediaMTX sync, uploads, Azure deployment), then started the v2.0 rebuild in Next.js and Material UI.',
    overview:
      'A video management system for elections. Operators watch live HLS feeds from polling-station cameras in grid layouts, review recordings, track device health, get alerts, monitor queues and draw monitoring zones. Super-admins configure screens, branding, filters and user access.',
    objective: 'Give election authorities real-time visibility of polling stations through live camera feeds.',
    outcome: '[Election(s) it was used for, and number of cameras or booths]',
    responsibilities: [
      'Frontend: live view, camera matrix, map matrix, device monitor, alerts, playback, zone drawing, people counting, user management and page-access configuration',
      'Admin panel: experience control, filters, insights, layout visibility, page access, screen branding, users and login',
      'Backend: staggered smart recording, MediaMTX status sync, device-installation Excel upload, Azure Blob uploads and token expiry',
      'CI/CD: GitHub Actions deployment workflows (SSH and nginx) for the frontend and admin panel',
    ],
    contributions: [
      'Fixed feed flickering and loading on the camera matrix; HLS support across all video players',
      'Per-screen API loading so only the data a screen needs is fetched',
      'v2.0 (Next.js + MUI): project-schema context with per-screen overrides, role-based labels, localisation and captcha login',
      'Moved backend storage and URLs to Azure',
    ],
    technologies: [
      'React.js', 'Vite', 'Next.js', 'Material UI', 'JavaScript (ES6+)', 'HLS video streaming', 'Recharts',
      'Python FastAPI', 'SQLAlchemy', 'PostgreSQL', 'REST APIs', 'JWT', 'MediaMTX', 'OpenCV',
      'Microsoft Azure', 'GitHub Actions', 'nginx', 'Git', 'GitHub',
    ],
    deliverables: [
      'Monitoring web app (ELECTION-VMS-FRONTEND)',
      'Admin panel (ELECTION-VMS-ADMIN-PANEL-FRONTEND)',
      'Backend (ELECTION-VMS-BACKEND)',
      'v2.0 frontend rebuild (in progress) and admin panel v2.0 scaffold',
    ],
    challenges: [
      'Many simultaneous HLS feeds without flicker or overload',
      'Recording many streams without CPU spikes (staggered starts)',
      'Deployment pipeline issues: SSH handshake, nginx permissions and DNS',
    ],
    evidence: [
      privateRepo('ELECTION-VMS-FRONTEND', 100),
      privateRepo('ELECTION-VMS-ADMIN-PANEL-FRONTEND', 71),
      privateRepo('ELECTION-VMS-BACKEND', 51),
      privateRepo('ELECTION-VMS-FRONTEND-V2.0', 23),
    ],
  },
  {
    id: 'project-03',
    illustration: 'inventory',
    name: 'Invex IMS (InveTrack)',
    live: { url: 'https://invexims.snredatas.com/', note: 'Sign-in required' },
    tagline: 'Inventory, stores and procurement ERP',
    category: 'software',
    status: 'ongoing',
    period: 'Dec 2025 — Present',
    featured: true,
    source: GITHUB,
    role: 'Main developer: frontend, backend, microservices, API gateway and AI service',
    summary:
      'Built the InveTrack web and Android frontend and the FastAPI backend, then split the backend into seven microservices behind an API gateway with a one-command deployment orchestrator. Also built a RAG assistant that answers inventory questions.',
    overview:
      'An ERP for running project inventory, for example election surveillance projects: operations planning (camera and equipment breakdown per district), purchase orders, goods receipt, delivery and receive challans, e-way bills, stock and serialised assets, vendors, warehouses, support tickets, discrepancies and reports.',
    objective: 'Track every item from purchase to warehouse to site for SNR Edatas projects.',
    outcome: '[In use internally? Number of warehouses, projects or users]',
    responsibilities: [
      'Frontend: operations, stores, GRN, item master, stock, store reports, purchase summary and delivery; PDF, Word and Excel exports; Capacitor Android build',
      'Seven FastAPI + MongoDB microservices: Auth, Inventory Engine, Stores, Operations, Partner, Procurement and Support',
      'API gateway / reverse proxy with an interactive deployment orchestrator',
      'AI service: RAG over business data',
    ],
    contributions: [
      'Automatic document numbering for GRNs, purchase orders, items, vendors and tickets',
      'GST tax calculation and PO PDF generation; one PO to multiple warehouses',
      'Multi-store role-based access and a user activity audit log',
      'Election order / RFP document parsing to pre-fill operations',
      'Delivery-challan reconciliation across destinations with discrepancy checks',
      'RAG assistant: MongoDB to Qdrant sync, hybrid search (embeddings + BM25), LangChain, Google Gemini and an intent classifier',
    ],
    technologies: [
      'React.js', 'Vite', 'JavaScript (ES6+)', 'Capacitor', 'ECharts', 'Recharts', 'jsPDF',
      'Python FastAPI', 'MongoDB', 'JWT', 'REST APIs',
      'LangChain', 'RAG pipelines', 'Qdrant', 'Google Gemini', 'LLM chatbots', 'Prompt engineering',
      'Docker', 'nginx', 'Linux', 'Git', 'GitHub',
    ],
    deliverables: [
      'InveTrack web app and Android APK (INVEX-IMS-FRONTEND-V1.0)',
      '7 microservices: Auth, Inventory Engine, Stores, Operations, Partner, Procurement, Support',
      'API gateway, AI service and the earlier monolith backend',
    ],
    challenges: [
      'Splitting a feature-based monolith into independent services without breaking routes',
      'Keeping stock figures consistent across GRN, delivery challans and returns',
      'Project-scoped versus global item catalogues',
    ],
    evidence: [
      privateRepo('INVEX-IMS-FRONTEND-V1.0', '525+'),
      privateRepo('INVEX-IMS-BACKEND', 247),
      privateRepo('INVEX-IMS organisation: microservices, gateway and AI'),
      { type: 'build', label: '[InveTrack Android APK]', url: '' },
    ],
  },
  {
    id: 'project-04',
    illustration: 'network',
    name: 'NMS Enterprise',
    // Live and used by its users; no public link to share.
    live: { inUse: true, note: 'In use by its users' },
    tagline: 'Network management and monitoring system',
    category: 'monitoring',
    status: 'production',
    period: 'Jul 2025 — Oct 2026',
    featured: true,
    source: GITHUB,
    role: 'Sole frontend developer and backend developer',
    summary:
      'Built the NMS dashboard (React) and then the enterprise Next.js frontend with 20+ modules and Docker packaging, plus an Expo app for handling tickets. Also built the updated FastAPI backend with SNMP polling and traps, alert, log and APM engines, and enterprise sign-in.',
    overview:
      'Monitors routers, switches, firewalls, servers, UPS, VMware and IP cameras. It discovers devices, polls metrics, receives SNMP traps, draws network topology, raises alarms and tickets, and produces SLA and compliance reports.',
    objective: '[Business objective: internal product or client deployment]',
    outcome: '[Outcome to confirm]',
    responsibilities: [
      'Frontend modules: dashboards, network monitoring, topology, NetPath, flow, metric and APM explorers, alarms, SNMP traps, logs, SLA, SLO, ticketing, audit, reports, discovery and settings',
      'SLA PDF reports with compliance badges and annexure',
      'Backend: SNMP polling and async trap engine, alert, log and APM engines, SLO reports, tickets and infrastructure summary',
      'Docker image and docker-compose deployment with a daemon service',
      'NMS ticket mobile app (Expo): dashboard, ticket acknowledgement and resolution, token refresh',
    ],
    contributions: [
      'Topology views with Cytoscape and force-graph',
      'Time-series history in PostgreSQL for CPU, memory and latency trends',
      'Enterprise authentication: JWT, TOTP 2FA, Microsoft MSAL, LDAP and SAML',
    ],
    technologies: [
      'Next.js', 'React.js', 'Vite', 'JavaScript (ES6+)', 'Ant Design', 'ECharts', 'Recharts', 'Cytoscape', 'Leaflet', 'jsPDF',
      'Python FastAPI', 'SQLAlchemy', 'PostgreSQL', 'PySNMP', 'REST APIs', 'JWT', 'React Native', 'Expo', 'TypeScript',
      'Docker', 'Linux', 'Git', 'GitHub',
    ],
    deliverables: [
      'Enterprise frontend with Docker setup (NMS-SYSTEM-ENTERPRISE-FRONTEND)',
      'Updated backend (NMS-SYSTEM-ENTERPRISE-BACKEND-UPDATED)',
      'Earlier dashboard (NMS_DASHBOARD_FRONTEND)',
      'Ticket mobile app (NMS-TICKET-GRID-MOBILE-APP)',
    ],
    challenges: [
      'Running the SNMP trap receiver inside the uvicorn event loop (native asyncio)',
      'Keeping a large number of modules consistent through a shared component library',
    ],
    evidence: [
      {
        type: 'repository',
        label: 'NMS-SYSTEM-ENTERPRISE-FRONTEND · 185 commits (public)',
        url: 'https://github.com/NMS-SYSTEM-ENTERPRISE/NMS-SYSTEM-ENTERPRISE-FRONTEND',
      },
      privateRepo('NMS-SYSTEM-ENTERPRISE-BACKEND-UPDATED', 34),
      privateRepo('NMS_DASHBOARD_FRONTEND', 202),
      personalRepo('NMS-TICKET-GRID-MOBILE-APP', 9),
    ],
  },
  {
    id: 'project-05',
    illustration: 'temple',
    name: 'Ashramam VMS: Statue of Equality',
    live: { url: 'https://soe.snredatas.com/' },
    tagline: 'Temple campus video management, web and mobile',
    category: 'monitoring',
    status: 'tbc',
    period: 'Jun 2025 — Oct 2026',
    featured: true,
    source: GITHUB,
    role: 'Frontend developer (sole on v1.1 and the mobile app), AI backend contributor',
    summary:
      'Built the VMS dashboard for the Statue of Equality in two generations (React, then Next.js), the Flutter mobile app, and an AI chatbot backend that answers questions over the system data.',
    overview:
      'Monitors the temple campus cameras: live HLS feeds, AI alerts, devices, members, poojas, visitor capacity planning, system performance and users, plus an AI chat assistant.',
    objective: '[Business objective to confirm]',
    outcome: '[Deployed at the Statue of Equality? Cameras covered]',
    responsibilities: [
      'v1 dashboard (React + Vite): overview, devices, alerts, priest, users and AI-model pages; Docker',
      'v1.1 (Next.js): feeds, alerts, capacity planner, poojas, members, devices, system performance, settings, users and chatbot UI',
      'Flutter app: dashboard, alerts with filters, feeds, devices, members, poojas and users',
      'AI backend: intent-based semantic querying, chat sessions in MongoDB, SSE streaming',
    ],
    contributions: [
      'Fixed a Chrome crash on the feeds page by moving to the hls.js light build',
      'Staggered HLS stream start so a 3×3 grid loads within the browser connection limit',
      'Chatbot UI with markdown rendering, session sync and edit support',
    ],
    technologies: ['React.js', 'Next.js', 'Vite', 'JavaScript (ES6+)', 'HLS video streaming', 'Recharts', 'Flutter', 'Python FastAPI', 'MongoDB', 'LLM chatbots', 'Docker', 'Git', 'GitHub'],
    deliverables: [
      'Dashboard v1 (ASHRAMAM_VMS_FRONT_END) and v1.1 (STATUE-OF-EQUALITY-FRONTEND)',
      'Flutter mobile app (STATUE-OF-EQUALITY-MOBILE-APP)',
      'AI chatbot backend (STATUE-OF-EQUALITY-AI-BACKEND)',
    ],
    challenges: ['Browser crashes and blocked streams with many HLS feeds (fixes documented in the README)'],
    evidence: [
      privateRepo('STATUE-OF-EQUALITY-FRONTEND', 168),
      privateRepo('ASHRAMAM_VMS_FRONT_END', 90),
      privateRepo('STATUE-OF-EQUALITY-MOBILE-APP', 38),
      privateRepo('STATUE-OF-EQUALITY-AI-BACKEND', 8),
    ],
  },
  {
    id: 'project-06',
    illustration: 'peopleCount',
    name: 'VSVP Live Count',
    tagline: 'AI people counting for a world-record attempt',
    category: 'ai',
    status: 'tbc',
    period: 'Nov 2026',
    featured: true,
    source: GITHUB,
    role: 'AI backend and dashboard developer',
    summary:
      'Built the YOLO people-counting engine and the MediaMTX stream handling in the backend, plus the live count dashboard with CSV and PDF proof reports.',
    overview:
      'Counts every person seen by AI cameras at the Statue of Equality, Hyderabad, for Viswa Santhi Virat Parayanam, an official GUINNESS WORLD RECORDS™ title attempt on 10 November 2026. Each count is recorded with time, camera, queue and photo, and can be downloaded as CSV or a PDF proof report.',
    objective: 'Provide an auditable, live count of participants for the record attempt.',
    outcome: '[Final count, and whether the record was achieved]',
    responsibilities: [
      'People-counting engine (YOLO) with worker threads and counting rules',
      'Camera management and MediaMTX stream services (HLS)',
      'CUDA/cuDNN configuration with a fallback for the event GPU',
      'Dashboard: event countdown, live KPIs, queue-wise chart, records, video wall and exports',
    ],
    contributions: ['Unit tests for the detection counting rules and geometry', 'Heartbeat and stream-connected logging; record write guard'],
    technologies: ['Python FastAPI', 'Computer-vision inference', 'YOLO', 'CUDA', 'MediaMTX', 'HLS video streaming', 'Next.js', 'Material UI', 'jsPDF', 'Git', 'GitHub'],
    deliverables: ['AI backend (VSVP-BACKEND-AI)', 'Live count dashboard (VSVP-FRONTEND)', 'CSV and PDF proof reports'],
    challenges: ['GPU runtime issues (cuDNN fallback) on the event hardware', 'Counting each person once across camera geometry'],
    evidence: [privateRepo('VSVP-BACKEND-AI', 11), privateRepo('VSVP-FRONTEND')],
  },
  {
    id: 'project-07',
    illustration: 'tenderAi',
    name: 'BidNova',
    tagline: 'AI tender intelligence hub',
    category: 'ai',
    status: 'tbc',
    period: 'Jul 2026',
    source: GITHUB,
    role: 'Sole developer',
    summary:
      'Built the whole system: the discovery and scraping pipeline, Llama 3.1 extraction through Ollama, the PostgreSQL store and the Next.js tender dashboard with live pipeline logs.',
    overview:
      'Discovers procurement portals through web search and scrapes static and dynamic sites, including PDFs. A local LLM turns the raw text into structured tender records, shown in a dense dashboard.',
    objective: 'Find relevant government tenders automatically instead of searching portals by hand.',
    outcome: '[Outcome to confirm]',
    responsibilities: [
      'Web discovery service, scraper manager and Playwright scraper with proxy rotation and authenticated PDF download',
      'LLM extraction prompts, validation and a re-extraction endpoint',
      'Keyword, source and tender modules; daily statistics; Excel upload',
      'Real-time pipeline progress over Server-Sent Events',
      'Frontend: tenders dashboard, discovery page with live logs, date and category navigation, Excel export',
    ],
    contributions: ['Replaced Google Programmable Search with DuckDuckGo search', 'pgvector extension and semantic search module'],
    technologies: ['Python FastAPI', 'SQLAlchemy', 'PostgreSQL', 'pgvector', 'Playwright', 'Ollama', 'Prompt engineering', 'Next.js', 'Tailwind CSS', 'Recharts', 'Git', 'GitHub'],
    deliverables: ['BID-NOVA-AI-BACKEND and BID-NOVA-FRONTEND, with architecture diagrams in the READMEs'],
    challenges: ['Robust scraping of JavaScript-heavy portals', 'Extracting dates, contacts and attachments reliably from unstructured text'],
    evidence: [privateRepo('BID-NOVA-AI-BACKEND', 22), privateRepo('BID-NOVA-FRONTEND', 44)],
  },
  {
    id: 'project-08',
    illustration: 'aiStudio',
    name: 'SNR AI Studio',
    tagline: 'Local-first AI software studio',
    category: 'ai',
    status: 'tbc',
    period: 'Sep 2026',
    source: GITHUB,
    role: 'Platform designer and developer',
    summary:
      'Designed the platform and built the phase 1 backend, the phase 2 frontend and the phase 3 prompt-management system, with full architecture documentation.',
    overview:
      'An AI-native development workbench (chat, file explorer, live preview and terminal) running on a local Ollama coding model with no external API.',
    objective: '[Business objective to confirm]',
    outcome: 'Foundation phases 1–3 committed; the prompt system has 33 passing tests.',
    responsibilities: [
      'Backend: async FastAPI gateway with REST and SSE streaming, layered API, engine and provider design',
      'Frontend: multi-panel studio layout (files, chat, preview, terminal) with a streaming client',
      'Prompts: versioned prompt registry (planner, generator, bug-fix, review, update) with loader and validator',
      'Architecture documentation: vision, system design, stack, AI multi-agent design and workspace runtime',
    ],
    contributions: ['Provider abstraction so the model or runtime can change without touching the API'],
    technologies: ['Python FastAPI', 'pytest', 'Ollama', 'Prompt engineering', 'Next.js', 'React.js', 'Tailwind CSS', 'Vitest', 'Git', 'GitHub'],
    deliverables: ['Backend, frontend, prompts, templates and docs repositories'],
    challenges: ['Streaming model output to the browser without exposing the model service'],
    evidence: [privateRepo('SNR-EDATAS-AI-ORG: SNR-AI-STUDIO-* repositories')],
  },
  {
    id: 'project-09',
    illustration: 'attendance',
    name: 'PollConnect Operator Portal',
    tagline: 'Operator attendance with face verification',
    category: 'software',
    status: 'tbc',
    period: 'Mar 2026',
    source: GITHUB,
    role: 'Sole developer: mobile app, backend and admin panel',
    summary: 'Built the Expo mobile app, the FastAPI backend and the Next.js admin panel for managing election-station operators.',
    overview:
      'Operators sign in, select their station, verify their location, capture their face for attendance, and start and end duty. Location is tracked and the app works offline with a sync queue. Admins register stations and operators in bulk and watch attendance and tracking on a map.',
    objective: '[Business objective to confirm]',
    outcome: '[Election used for, number of operators]',
    responsibilities: [
      'Mobile: login, station selection, location verification, face capture, attendance, duty log, live map, alerts and offline sync',
      'Backend: single and bulk station/operator registration, operator auth, super-admin APIs, face verification and Azure Blob uploads',
      'Admin panel: overview, operators, stations, attendance and map tracking; deployment workflow',
    ],
    contributions: ['Offline-first design with a SQLite queue and background location tasks'],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Python FastAPI', 'SQLAlchemy', 'PostgreSQL', 'JWT', 'Computer-vision inference', 'OpenCV', 'Next.js', 'Microsoft Azure', 'GitHub Actions', 'nginx'],
    deliverables: ['Operator mobile app', 'Operator management backend', 'Admin panel'],
    challenges: ['Reliable duty start/end syncing and location capture in the field'],
    evidence: [
      privateRepo('OPERATOR-MANEGEMENT-FRONTEND-MOBILE-APP', 23),
      privateRepo('OPERATOR-MANAGEMENT-BACKEND', 33),
      privateRepo('OPERATOR-MANAGEMENT-ADMIN-PANEL-FRONTEND', 19),
    ],
  },
  {
    id: 'project-10',
    illustration: 'survey',
    name: 'Polling Booth Readiness Survey',
    tagline: 'Booth feasibility survey app and device scanner',
    category: 'integration',
    status: 'tbc',
    period: 'Oct 2025 — Mar 2026',
    source: GITHUB,
    role: 'Sole developer: mobile app, admin panel, backend and device scanner',
    summary:
      'Built the survey mobile app (including a custom native Android module), the admin panel and the backend. Also built a QR device-scanner web app for registering election devices to booths.',
    overview:
      'Surveyors visit polling booths and capture GPS-verified location, SIM and Wi-Fi signal, network speed and photos in a 5-step survey. Admins review submissions, correct coordinates and manage users and operators.',
    objective: 'Check in advance that each booth can support live camera streaming.',
    outcome: '[Number of booths surveyed, and for which election]',
    responsibilities: [
      'Mobile: 5-step survey, geo-proximity check with live distance to booth, SIM and Wi-Fi checks, speed test and image upload',
      'Native Android module (TelephonyManager) after moving Expo to a prebuild',
      'Admin panel: dashboard, submissions, GPS correction, Excel import/export and user management',
      'Backend: geo-validation, Excel upload, per-booth Azure Blob storage, super-admin login and operator management',
      'Device scanner: QR scanning and device registration to booths',
    ],
    technologies: ['React Native', 'Expo', 'Android (Java)', 'React.js', 'Vite', 'Python FastAPI', 'PostgreSQL', 'Microsoft Azure', 'GitHub Actions', 'nginx'],
    deliverables: ['Survey mobile app', 'Admin panel', 'Backend', 'Election device scanner'],
    challenges: ['Standard Expo modules cannot read radio signal data, so it needed a custom native bridge'],
    evidence: [
      privateRepo('ELECTION-POLLING-BOOTH-READINESS-MOBILEAPP', 14),
      privateRepo('ELECTION-POLLING-BOOTH-READINESS-ADMINPANEL-FRONTEND', 26),
      privateRepo('ELECTION-POLLING-BOOTH-READINESS-BACKEND', 22),
      privateRepo('ELECTION_DEVICE_SCANNER', 12),
      privateRepo('ELECTION-DEVICE-SCANNER-FRONTEND', 1),
      personalRepo('POLLING_BOOTH_READINESS (first version, Oct 2025)', 5),
    ],
  },
  {
    id: 'project-11',
    illustration: 'simIot',
    name: 'SNR IoTHub',
    tagline: 'Jio IoT SIM fleet management portal',
    category: 'integration',
    status: 'tbc',
    period: 'Mar 2026 — Nov 2026',
    source: GITHUB,
    role: 'Sole developer: backend and frontend',
    summary:
      'Integrated the Jio IoT Connect CMP API (AES-256 payloads) in a FastAPI service with scheduled PostgreSQL sync, and built the Next.js and Material UI portal on top of it.',
    overview:
      'Shows fleet counts, SIM states, device binding and rate plans. Users filter, sort and export SIMs, open SIM details and usage, edit aliases, and change state or rate plan with an audit trail.',
    objective: 'Manage SNR Edatas IoT SIMs from one portal.',
    outcome: '[Fleet size; in daily use?]',
    responsibilities: [
      'CMP API client with AES-256 encryption and token renewal',
      'Background sync with advisory locks, run history and live fallback',
      'SIM state and rate-plan change endpoints with audit',
      'Portal: dashboard charts, server-paged data grid with CSV export, SIM details, change dialogs, audit and live sync status',
    ],
    technologies: ['Python FastAPI', 'PostgreSQL', 'REST APIs', 'Next.js', 'Material UI', 'Git', 'GitHub'],
    deliverables: ['JIO-SIM-MANAGEMENT-BACKEND', 'JIO-SIM-MANAGEMENT-FRONTEND', 'CMP API documentation'],
    challenges: ['Keeping the portal fast and correct when the CMP API is slow or fails (cached copy with stale and failed indicators)'],
    evidence: [privateRepo('JIO-SIM-MANAGEMENT-BACKEND', 36), privateRepo('JIO-SIM-MANAGEMENT-FRONTEND', 53)],
  },
  {
    id: 'project-12',
    illustration: 'hrSuite',
    name: 'WorkSphere',
    tagline: 'HR and office management suite',
    category: 'software',
    status: 'tbc',
    period: 'Jul 2025; Mar 2026 — Nov 2026',
    source: GITHUB,
    role: 'Mobile app developer, backend and web contributor',
    summary:
      'Built the WorkSphere mobile app for employees and admins, plus backend APIs. This followed an earlier office-management web app for employees, projects and tasks.',
    overview:
      'An HR and office system: attendance with location, leave and regularisation requests, employee profiles, projects, tasks and chat, with role-based access and first-login onboarding.',
    objective: '[Business objective: used inside SNR Edatas?]',
    outcome: '[Outcome to confirm]',
    responsibilities: [
      'Mobile: admin and employee route groups, attendance, regularisation, leaves, employee details and biometric unlock',
      'Backend: auth and security, MySQL and MongoDB data, Google Cloud Storage uploads and email',
      'Earlier web app: employee dashboard, projects, tasks and profile',
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Python FastAPI', 'SQLAlchemy', 'MySQL', 'MongoDB', 'React.js', 'Vite', 'Ant Design', 'GCP Cloud Run', 'Docker'],
    deliverables: ['WorkSphere mobile app (Android preview build)', 'WorkSphere backend', 'Office-management web frontend'],
    challenges: ['Replaced Microsoft Entra email with SMTP; fixed the Pydantic v2 migration'],
    evidence: [privateRepo('WORK-SPHERE-MOBILE-APP', 119), privateRepo('WORK-SPHERE-BACKEND', 11), privateRepo('WORK-SPHERE-FRONTEND', 21)],
  },
  {
    id: 'project-13',
    illustration: 'atm',
    name: 'ATM Guard',
    tagline: 'Smart surveillance command dashboard for ATMs',
    category: 'monitoring',
    status: 'tbc',
    period: 'Mar 2026',
    source: GITHUB,
    role: 'Sole frontend developer',
    summary: 'Built the Next.js command dashboard and integrated its APIs: ATMs, cameras, Raspberry Pi units, squads, alerts and the command screen.',
    overview:
      'Monitors ATMs fitted with cameras and sensors on Raspberry Pi units: online/offline status, threat map, live feeds, alert handling and response-squad assignment.',
    objective: '[Business objective to confirm]',
    outcome: '[Pilot or client deployment?]',
    responsibilities: [
      'Screens: dashboard, ATM management, alerts, camera and Pi registration, squad management, tactical map, 3×3 command feed grid and users',
      'Live feeds over WebRTC and HLS',
    ],
    technologies: ['Next.js', 'React.js', 'JavaScript (ES6+)', 'Leaflet', 'Mapbox GL', 'HLS video streaming', 'WebRTC', 'Recharts'],
    deliverables: ['SMART-SURVEILLANCE-IN-ATMS-FRONTEND'],
    evidence: [privateRepo('SMART-SURVEILLANCE-IN-ATMS-FRONTEND', 16)],
  },
  {
    id: 'project-14',
    illustration: 'documents',
    name: 'HR Docs Generator',
    live: { url: 'https://hrdocsgen.snredatas.com/' },
    tagline: 'HR letters on the letterhead, emailed by queue',
    category: 'software',
    status: 'tbc',
    period: 'Jul 2026',
    source: GITHUB,
    role: 'Sole developer: frontend and backend',
    summary: 'Built the Next.js document generator and the Express/MongoDB backend with JWT auth, letter settings and an asynchronous email queue.',
    overview: 'HR staff choose an employee and a document type, fill the form, preview it on the letterhead, export it as PDF or image, and send it by email.',
    objective: 'Speed up HR letter creation and delivery.',
    outcome: '[In use by SNR Edatas HR?]',
    responsibilities: [
      'Document generator, letterhead, PDF and image export, email-queue screen, employees and users',
      'Backend: JWT and refresh-token auth, employees, documents, letter settings, email queue and PDF generation',
    ],
    technologies: ['Next.js', 'React.js', 'jsPDF', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    deliverables: ['HR-DOCS-GENERATOR-FRONTEND', 'HR-DOCS-GENERATOR-BACKEND'],
    challenges: ['Making the emailed document match the previewed template exactly'],
    evidence: [privateRepo('HR-DOCS-GENERATOR-FRONTEND', 55), privateRepo('HR-DOCS-GENERATOR-BACKEND', 12)],
  },
  {
    id: 'project-15',
    illustration: 'visitor',
    name: 'Vist-Log',
    live: { url: 'https://vistlog.snredatas.com/' },
    tagline: 'Visitor management with phone capture',
    category: 'software',
    status: 'tbc',
    period: 'Jun 2026',
    source: GITHUB,
    role: 'Sole developer: frontend and backend',
    summary: "Built the Next.js visitor portal and the Express backend, including a QR hand-off so a phone captures the visitor's photo, signature and ID proof.",
    overview: 'Reception creates entries, captures visitor details on a phone, and views, searches and exports visits with dashboard charts.',
    objective: '[Business objective: SNR Edatas office reception?]',
    outcome: '[In use?]',
    responsibilities: [
      'New entry, view entry, reports, dashboard and single-visitor PDF',
      'Mobile capture session API, CSV export, date-range filters and unique-visitor search',
    ],
    technologies: ['Next.js', 'TypeScript', 'Highcharts', 'jsPDF', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    deliverables: ['VIST-LOG-FRONTEND', 'VIST-LOG-BACKEND'],
    challenges: ['Moving captured media to absolute URLs, with a migration script'],
    evidence: [privateRepo('VIST-LOG-FRONTEND', 35), privateRepo('VIST-LOG-BACKEND', 11)],
  },
  {
    id: 'project-16',
    illustration: 'assetTag',
    name: 'VisiTag',
    live: { url: 'https://visitag.snredatas.com/' },
    tagline: 'Device asset tagging with QR and barcode labels',
    category: 'software',
    status: 'tbc',
    period: 'Jun 2026',
    source: GITHUB,
    role: 'Sole developer: frontend and backend',
    summary: 'Built the Next.js frontend and the NestJS backend, and packaged both as one Docker image.',
    overview: 'Users register devices such as cameras, generate QR and barcode labels for printing, and see day-wise and user-wise tagging reports, with role-based access.',
    objective: '[Business objective to confirm]',
    outcome: '[Used for which project?]',
    responsibilities: ['Devices, print, reports, users and dashboard screens with role-based navigation', 'NestJS: JWT auth, roles, asset rules, devices, print, reports and Swagger'],
    technologies: ['Next.js', 'TypeScript', 'Recharts', 'jsPDF', 'NestJS', 'MongoDB', 'JWT', 'Docker'],
    deliverables: ['VISI-TAG-FRONTEND', 'VISI-TAG-BACKEND', 'All-in-one Docker image'],
    challenges: ['Serving the static Next.js export from the NestJS server in one container'],
    evidence: [privateRepo('VISI-TAG-FRONTEND', 8), privateRepo('VISI-TAG-BACKEND', 3)],
  },
  {
    id: 'project-17',
    illustration: 'certificate',
    name: 'Certificate Builder',
    live: { url: 'https://certificate-builder-internal.vercel.app/', note: 'Sign-in required' },
    tagline: 'Certificates with QR verification',
    category: 'software',
    status: 'tbc',
    period: 'May 2026 — Nov 2026',
    source: GITHUB,
    role: 'Sole developer',
    summary: 'Built a Next.js tool for designing certificates from templates, exporting them as PDF or image, and verifying them by QR.',
    overview: 'HR fills in the recipient, training period and signatures, picks a template (internship or completion) and exports. A verify page checks certificates.',
    objective: '[Business objective to confirm]',
    outcome: '[Certificates issued]',
    responsibilities: ['Builder UI, templates, editable period with quick-select, name font controls, default signatures and the verify page'],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'jsPDF'],
    deliverables: ['certificate-builder-internal'],
    challenges: ['Consistent name sizing across templates'],
    evidence: [
      {
        type: 'repository',
        label: 'certificate-builder-internal · 8 commits (public)',
        url: 'https://github.com/SNR-HR-TOOLS/certificate-builder-internal',
      },
    ],
  },
  {
    id: 'project-18',
    illustration: 'website',
    name: 'SNR Edatas Website & Admin Panel',
    live: { url: 'https://www.snredatas.com/' },
    tagline: 'Company website with admin panel and API',
    category: 'software',
    status: 'production',
    period: 'Jun 2025 — Mar 2026',
    featured: true,
    source: GITHUB,
    role: 'Designed and built the entire website (sole developer)',
    summary:
      'Designed and built the entire SNR Edatas company website on my own, live at www.snredatas.com, with its Next.js admin panel and FastAPI/MongoDB backend. Also built the Savyasachee marketing site and an SNR services site that showcases the company web and mobile projects.',
    overview:
      'Public pages: home, about, services, projects, management, certifications, careers and contact. The admin panel manages careers, certifications, contacts, projects, management and services.',
    objective: 'Present the company and collect enquiries and job applications.',
    outcome: 'The company website is live at www.snredatas.com.',
    responsibilities: [
      'The whole public website: design, every page, responsive layout, carousels, testimonials and SEO metadata',
      'Admin panel: login, careers, certifications and contact management',
      'Backend: CRUD APIs with pagination, uploads and JWT',
      'Savyasachee site: pages, FAQ, sitemap and robots.txt',
      'SNR services site (Next.js): project showcase with web and mobile app sections, responsive design, SEO and Docker',
    ],
    technologies: ['React.js', 'Vite', 'Next.js', 'JavaScript (ES6+)', 'Python FastAPI', 'MongoDB', 'JWT', 'Docker'],
    deliverables: ['SNR_EDATAS_WEBAPP_FRONT_END', 'SNR_LANDING_ADMIN_PANEL_FRONTEND', 'SNR_LANDING_ADMIN_PANEL_BACKEND', 'SAVYASACHEE', 'snr-services'],
    challenges: ['Horizontal scrolling and responsive issues across pages'],
    evidence: [
      privateRepo('SNR_EDATAS_WEBAPP_FRONT_END', 70),
      privateRepo('SNR_LANDING_ADMIN_PANEL_FRONTEND', 6),
      privateRepo('SNR_LANDING_ADMIN_PANEL_BACKEND', 7),
      privateRepo('SAVYASACHEE', 11),
      personalRepo('snr-services', 11),
    ],
  },
  {
    id: 'project-19',
    illustration: 'vmsDashboard',
    name: 'VMS Dashboard',
    tagline: 'The first VMS frontend',
    category: 'monitoring',
    status: 'tbc',
    period: 'May 2025 — Oct 2025',
    source: GITHUB,
    role: 'Frontend developer',
    summary:
      "Built the company's first VMS dashboard screens (devices, device monitor, camera intelligence, alerts, admin and support, users) and shared UI components.",
    overview:
      'A video management dashboard for monitoring surveillance infrastructure, with device upload from Excel, pagination, theme and font selectors, and an Android build through Capacitor.',
    objective: '[Business objective to confirm]',
    outcome: '[Which product or client did this become?]',
    responsibilities: ['Screens, layouts, pagination, form inputs, empty states, zone drawing and people counting'],
    technologies: ['React.js', 'Vite', 'HLS video streaming', 'jsPDF', 'Capacitor'],
    deliverables: ['FRONT_END repository'],
    evidence: [privateRepo('FRONT_END', 52)],
  },
  {
    id: 'project-20',
    illustration: 'demoDashboards',
    name: 'Client Demo Dashboards',
    tagline: 'NSE Examination, Insight Campus, ICFAI and Sales Flow Insight',
    category: 'monitoring',
    status: 'tbc',
    period: 'Jun 2025 — Jan 2026',
    source: GITHUB,
    role: 'Sole developer',
    summary:
      'Built four React demo dashboards: exam-hall monitoring with AI detection feeds, a campus system, a college-monitoring demo for ICFAI University and a retail analytics dashboard.',
    overview:
      'NSE Examination: dashboard, monitoring and alerts with crowd-detection and phone-detection video. Insight Campus: school, student, member and device management, attendance, mid-day meal tracking, video feed and reports. ICFAI University demo: candidate registration, student monitoring, college blocks and classrooms, device and member management, dashboard feeds and zones. Sales Flow Insight: retail analytics, member management and live device feeds with alerts.',
    objective: '[Business objective: client demos or pitches?]',
    outcome: '[Outcome to confirm]',
    responsibilities: [
      'All screens and responsive layouts',
      'Husky pre-commit and pre-push hooks with branch protection (Insight Campus)',
      'ICFAI demo: adapted the screens to college data and integrated the device, member and zone (polygon) APIs',
      'Sales Flow Insight: analytics charts, member management with image uploads, and device feeds with alerts and drawing tools',
    ],
    technologies: ['React.js', 'Vite', 'Ant Design', 'HLS video streaming', 'Recharts', 'jsPDF'],
    deliverables: ['NSE_EXAMINATION_FRONT_END', 'INSIGHT_CAMPUS', 'ICFAI-UNIVERSITY-DEMO-FRONTEND', 'sales-flow-insight-frontend'],
    evidence: [
      privateRepo('NSE_EXAMINATION_FRONT_END', 10),
      privateRepo('INSIGHT_CAMPUS', 19),
      personalRepo('ICFAI-UNIVERSITY-DEMO-FRONTEND', 9),
      personalRepo('sales-flow-insight-frontend', 2),
    ],
  },
];

export default projects;

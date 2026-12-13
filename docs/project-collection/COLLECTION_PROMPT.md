# Prompt: collect my projects for the portfolio

**What this is for.** Run this in Claude Code on the computer where your project
folders live. Claude reads each project, asks you what it cannot know from the
code, takes screenshots of the running apps, and writes everything into one
export folder. Bring that folder back to the portfolio workspace and ask
Claude there to "update the portfolio from portfolio-export". The cards,
details drawer, covers and technology lists are then filled in from it.

**How to use it.**
1. Open Claude Code in the folder that contains all your project folders
   (or give it the path when it asks).
2. Paste everything between the two lines below as your first message.
3. Answer its questions. Approve or decline each action it proposes
   (installing dependencies, starting an app, opening a browser).
4. When it finishes, copy the `portfolio-export` folder into the portfolio
   workspace (for example `karthik-workspace/incoming/portfolio-export`).

---

You are helping me prepare factual material for my professional portfolio
(my work at SNR Edatas Private Limited, May 2025 to present). The current
folder contains my project folders. Work through them carefully and
produce one export folder. Take your time; accuracy matters more than speed.

## Ground rules
- Facts only. Use what the code, configs, READMEs, docs and git history
  show, plus what I tell you. If something is unknown, write `[TO CONFIRM]`
  and add it to the questions list. Never invent metrics, user numbers,
  dates, clients, results or links.
- Privacy and security: never copy passwords, API keys, tokens, `.env`
  values, connection strings, internal hostnames or IP addresses, customer
  or personal data into the export. Do not open or print `.env` or secret
  files. Blur or crop anything sensitive before saving a screenshot, or skip
  that screen and tell me.
- Do not push, commit, deploy, delete or change anything in my projects.
  Only read, and run apps locally when I approve.
- Ask before installing dependencies, starting servers, using a browser, or
  any action that changes files outside `portfolio-export`.
- In git history, look only at commits authored by me (ask me which name or
  email I commit with) to understand my role. Do not list other people.

## Step 1 — Inventory
List every project folder you find with: folder name, what it appears to
be (one line), main languages/frameworks, whether it has a README, and
whether it looks runnable locally. Show me this table and wait. I will
confirm which ones belong in the portfolio, the display name of each,
which are key projects, and the order.

## Step 2 — Study each confirmed project
For each project, read the README/docs, package or dependency files,
folder structure, main entry points, routes/screens, API definitions,
database schema/migrations, Docker/CI files, and my own commits. From that,
draft every field of the spec template below. Then ask me, in one short
batch per project, only what the code cannot tell you: my exact role,
period, status, the business objective, the outcome, and whether a
repository link may be shared.

## Step 3 — Screenshots
For each project that can run locally (with my approval for every start):
- Start it, open it in a browser, and capture 3–6 clean screenshots of the
  most representative screens (dashboard/home first). Use demo or seed data
  only; if real data appears, stop and ask me.
- Viewport 1600×1000 for desktop screens. Save as PNG.
- Name them `cover.png` (the single best overview screen, used on the
  portfolio card) and `screen-01.png`, `screen-02.png`, …
- If a project cannot run, ask me whether I have existing screenshots,
  design files or a demo video to use instead. Do not fabricate visuals.
- Stop every server you started when done.

## Step 4 — Write the export
Create this structure next to the project folders:

```
portfolio-export/
  PROJECTS.md            ← every project, using the template below, in my chosen order
  QUESTIONS.md           ← everything still marked [TO CONFIRM], grouped by project
  project-01/cover.png
  project-01/screen-01.png
  project-02/…
```

Number projects `project-01`, `project-02`, … in the order I confirmed.
Use these exact values where a fixed list is given.

### Template (repeat per project in PROJECTS.md)

```
## project-XX — <Project name>

| Field | Value |
|---|---|
| id | project-XX |
| name | |
| tagline | one short descriptor |
| category | software · monitoring · ai · infrastructure · integration · engineering · other |
| status | production · ongoing · completed · maintenance · on-hold · tbc |
| period | e.g. Jun 2025 — Present |
| key project | yes / no |
| my role | |
| cover | project-XX/cover.png |

**Summary (1–2 lines, what I personally did)**
**Overview (what the system is)**
**Business objective**
**Outcome (one line, factual)**
**My responsibilities** (bullets)
**Key contributions** (bullets)
**Technologies** (bullets, spellings from the list below where they apply)
**Deliverables** (bullets)
**Challenges handled** (bullets)
**Evidence** (table: type | label | link or file)
  types: screenshot · repository · commit · pull-request · document · test-report · installation · video · build
**Screenshots** (table: file | what it shows)
**Open questions for me** (bullets)
```

Technology spellings: React.js, Next.js, Vite, TypeScript, JavaScript (ES6+),
Redux, Tailwind CSS, Material UI, HTML5, CSS3, Figma, Node.js, Express.js,
Python FastAPI, REST APIs, WebSockets, React Native, Expo, OpenAI API,
LangChain, LLM chatbots, RAG pipelines, Prompt engineering,
Computer-vision inference, HLS video streaming, Predictive risk scoring,
PostgreSQL, Redis, MongoDB, MySQL, AWS, Microsoft Azure, GCP Cloud Run,
Docker, CI/CD, Git, GitHub, Linux, Postman. New technologies are fine; spell
them the way their own docs do.

## Step 5 — Review with me
Show me a short summary: projects exported, screenshots per project, and
the open questions. Go through QUESTIONS.md with me and update PROJECTS.md
with my answers. Finally, re-check the export for secrets or personal data
and confirm nothing sensitive is included.

---

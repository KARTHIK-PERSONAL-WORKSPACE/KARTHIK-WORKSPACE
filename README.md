# Professional Experience & Project Portfolio

Scope: work at SNR Edatas Private Limited, May 2025 to present.

Single-page portfolio built with React 19, Vite, Material UI 9 and Lucide icons.
Frontend only: no backend, API or database.

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing content

All content lives in `src/data/`. Components never hold content.

| File | What it controls |
| --- | --- |
| `profile.js` | Name, designation, organisation, work mode, joining date, introduction, areas of expertise |
| `projects.js` | One object per project (role, summary, technologies, evidence…) |
| `categories.js` | Project categories (editable, add or remove freely) |
| `statuses.js` | Project status labels and colour tone |
| `brand.js` | Organization name and logos (`assets/images/snr-logo-xl.svg` full logo, `snr-logo-sm.svg` emblem) used in the hero and as the favicon |
| `skills.js` | Technologies grouped by work area. Drives the Technical Exposure area stats (click an area to highlight it), the technology tiles (one icon tile per technology, coloured by area) and the scrolling band; areas with no technologies are hidden. Tile icons are mapped in `components/TechnicalExposure/technologyIcons.js` |
| `contributions.js` | Organizational responsibilities, each placed in a stage (`plan`, `deliver`, `coordinate`). Shown as a simple tree diagram, a branch per stage |
| `fieldActivities.js` | Field operations outside the software projects (Tamil Nadu Assembly Elections 2026 camera operations, Nashik Kumbh onsite 3D survey): steps, scale and related project. Shown in *Field operations* and in the film |
| `timeline.js` | Professional journey milestones |
| `evidence.js` | Evidence types used in each project's detail panel |
| `navigation.js` | Sticky navigation items |
| `showreel.js` | Script for the overview film (one narration line per scene; `{words}` are filled from the data) |

**Key projects:** set `featured: true` on a project to mark it "Key" in the
project table (the "Key projects" toggle filters to these). Set `verified: true` and `source` once details are confirmed,
and the project gets a verified badge.

**Placeholders:** any text in `[square brackets]` is a placeholder and shows in
muted italics. Replace it with verified information.

**Joining date:** use `'YYYY-MM'` (e.g. `'2023-03'`) and the experience period
in the overview is calculated for you.

**Evidence** (shown in a project's detail panel): give an item either `url: 'https://…'` or `file: 'name.pdf'`
(and put the file in `public/evidence/`). Items with neither are listed as
"link pending". They never become broken links.

**Project register:** projects show as uniform cards (line glyph, number,
name, short description, category and status), 8 at a time with "Show more".
The glyph is picked with `illustration` (see ProjectDirectory/ProjectGlyph.jsx);
a `live` link adds an "Open live application" button. Screenshot covers
live in `public/projects/<id>/` and are set with `cover` on each project; see
`public/projects/README.md`.

**Collecting project details:** `docs/project-collection/COLLECTION_PROMPT.md`
is a prompt to run in Claude Code where the project folders live; it produces
a `portfolio-export` folder (spec + screenshots) to bring back here.
`PROJECT_SPEC_TEMPLATE.md` is the same format for filling in by hand. One search box
(name, role, description), a Filters panel (category, status, technology,
key projects, sort order) and CSV export. The technology list is built from each project's
`technologies`.

**Overview film:** "Watch the overview" beside *At a glance* opens a full-screen
film of under three minutes: the SNR logo, profile, the numbers, the
journey, expertise, projects, technologies, contributions and field
operations, all drawn from
`src/data`, so it updates itself. Everything lives in `src/components/Showreel/`
and needs no video or audio files:
- **Picture:** animated in code, edge to edge on any screen. Each chapter
  opens on a dark title card (a few words, one highlighted, with a moving
  geometric graphic) that closes into a dot to reveal the scene. Cards are the
  `statement` and `motif` fields in `src/data/showreel.js`.
- **Voice-over:** uses the browser's own speech voices, preferring a male
  Indian English voice; Edge's natural voices sound best.
- **Music:** an upbeat piano track generated live with the Web Audio API,
  with a whoosh on each title card. It dips under the voice.
- **Captions:** on by default. Viewers can switch the voice, music and
  captions off.

Keys: Space play/pause, ← → chapters, C captions, M mute, Esc close. Change
the words in `src/data/showreel.js`.

**Overview film as MP4:** `media/overview-film.mp4` (1920×1080, 30 fps, voice,
music and captions) is the same film rendered to video, to download or share.
After changing the film, render it again:

```
npm run render:film
```

`scripts/render-film.mjs` builds the site, opens the film in headless Chrome
or Edge, steps it frame by frame and encodes it with ffmpeg. The voice-over is
recorded with the Windows voice *Microsoft Ravi* (Indian English, male) by
`scripts/film/voice.ps1`, and the music is rendered from the same score as
the film. Needs Node 22+, ffmpeg on the PATH, Chrome or Edge, and Windows.
Options: `--out`, `--width`, `--height`, `--fps`, `--seconds N` (a quick
preview of the first N seconds).

**Deep links:** every project can be linked directly, e.g. `/#project-03`.

**PDF:** the print button (or Ctrl+P) gives a clean print layout with every
project expanded. Choose "Save as PDF".

## Structure

```
src/
  components/   one folder per section, plus common/ (shared building blocks)
  data/         content (index.js normalises it once at load)
  hooks/        active section, filters, project selection
  styles/       local fonts and print stylesheet
  theme/        design tokens and MUI theme
  utils/        pure helpers (dates, search, evidence, placeholders, metrics)
```

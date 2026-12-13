# Open questions for the portfolio

Everything shown in [brackets] on the site is waiting on one of these answers.
Answer in any form (even one line each) and the data files get updated.

## Security: act first (from the GitHub export)
1. A GitHub token is in plain text in `NMS-SYSTEM-ENTERPRISE-BACKEND-UPDATED/README.md` (first line, `github_pat_…`). Revoke it on GitHub and remove the line.
2. A GitHub token is in plain text in the local `STORE-MANAGEMENT/INVEX-IMS-FRONTEND-V1.0/README.md` (`ghp_…`). Revoke it, remove the line and check whether it was pushed.
3. INVEX-IMS-API-GATEWAY: a commit message mentions a "GitHub PAT" in the environment config. Check that no `.env` with a token was committed.
4. `.pem` private key files sit in the local ELECTION-WEB-CASTING folders. Keep them out of git.

## For all projects
- Is `KarthikDamanelloreDev` your second GitHub account? (22 commits in VSVP-FRONTEND, 56 in WORK-SPHERE-MOBILE-APP, 18 in INVEX-IMS-BACKEND.) Its commits are not counted on the site yet.
- Job title per project (Full-stack Developer, Frontend Developer, Software Engineer…). The site shows the role in plain words for now, e.g. "Sole developer".
- Can private repository links be shown? Until then the site names each private repository without a link.
- Are the order and the six key projects (01–06) right?
- Screenshots: add `cover.png` per project in `public/projects/project-XX/` and set `cover` on the project.

## Earlier portfolio entries not found in the GitHub export
These came from the resume. They are no longer listed as projects; say which should come back and with what details.
- Multi-Cloud Deployment & CI/CD (AWS, Azure, GCP Cloud Run). Azure and GCP work now appears inside Election VMS, PollConnect and WorkSphere.
- AIVision (local folder FRS-CROWD-AI-TOOL, Flutter; not in the GitHub orgs)
- VMS Infrastructure & Testing
- Visma / Offertflödet Integration
- Linux Infrastructure and Remote Access
- Recruitment and Technical Coordination (also covered under Organizational contributions)
- The resume described INVEX as Node.js/Express with an OpenAI chatbot and GCP Cloud Run, and NMS as a smart-city IoT platform with Redis and an Expo app. The code shows FastAPI/MongoDB microservices with a Gemini RAG assistant (Invex) and a network-monitoring system (NMS Enterprise). The site follows the code; tell me if an earlier version should also be described.

## Not included from GitHub (say if any should go in)
- No commits from you: ELECTION-VMS-FRONTEND-NEXT-MIGRATION, NMS-SYSTEM-BACKEND-INITIAL-VERSION, SMART-SURVEILLANCE-IN-ATMS-CHATBOT, ASHRAMAM_VMS_BACK_END, BACK_END, AI_TEAM
- 1–5 commits: ELECTION-VMS-SCREEN-SHARE-APP-FRONTEND, ELECTION-BOOTH-SPEED-TEST-NODE-BACKEND, DEVICE_MANAGEMENT, enterprise_vms, VISITOR_MANAGEMENT, SNR_TEAM_MANAGEMENT_LANDING_FRONTEND, BACKEND_INTERVIEW_ASSESSMENT, NETWORK_MANAGEMENT_SYSTEM_BACKEND
- Local-only: SALES-FLOW-INSIGHT, AUTO-LABEL-SSL, ICFAI-DEMO, FRS-CROWD-AI-TOOL, SNR-SERVICES-LATEST
- BHUMI-RAKSHA-PROPERTIES (excluded as you asked)

## GitHub audit, 13 Dec 2026
All 12 organisations (80 repositories; BHUMI-RAKSHA-PROPERTIES skipped) and the
12 repositories on the personal account were compared with the export.

Added to existing projects:
- NMS-TICKET-GRID-MOBILE-APP (personal, 9 commits, Feb–Jul 2026): Expo ticket app → project 04 NMS Enterprise
- snr-services (personal, 11 commits, Mar 2026): Next.js SNR services showcase site → project 18 website
- POLLING_BOOTH_READINESS (personal, 5 commits, Oct 2025) and ELECTION-VMS/ELECTION-DEVICE-SCANNER-FRONTEND (1 commit, Mar 2026) → project 10
- ICFAI-UNIVERSITY-DEMO-FRONTEND (personal, 9 commits, Dec 2025–Jan 2026) and sales-flow-insight-frontend (personal, 2 commits, Dec 2025) → project 20, now "Client Demo Dashboards"

Checked and left out (tell me if any should go in):
- Empty or never pushed: NASHIK-KUMBH-FRS, SNR-EDATAS-AI/RTSP_YOLO_v8 (public), SNR-DESIGN-SYSTEM, karthik-dev
- Only your initial commit: NMS-SYSTEM-ENTERPRISE-BACKEND (its 3 open pull requests are by other developers)
- NEXTLABEL_CRAFT_FRONTEND (personal, 3 commits, Oct 2025): team data-labelling screen. Related to AUTO-LABEL-SSL? Is it SNR work?
- E-SHARE (personal, 3 commits, Oct 2025, HTML): an "e-share" modal. What is it?
- rag-canavs (public, 1 commit, Mar 2026) and karthik-dev-d (Vercel starter, May 2026): look personal
- invex-ims-ai and NSE_EXAMINATION_FRONT_END on the personal account: copies of repositories already covered

## Per project
| Project | Still to confirm |
|---|---|
| 01 Kumbh CCTV Plans & 3D Twin | Objective wording; were the plans submitted to or approved by Central Railway? |
| 02 Election VMS | Which election(s), cameras or booths, went live? Your exact part next to the other developers |
| 03 Invex IMS | Live? Users, warehouses or projects? Can the URL or APK be shown? |
| 04 NMS Enterprise | Client or internal product? Devices monitored? |
| 05 Ashramam VMS | Deployed at the Statue of Equality? Cameras? |
| 06 VSVP Live Count | Final count and record result; can event photos be used? |
| 07 BidNova | Internal tool or product? Still in use? |
| 08 SNR AI Studio | Status; demo available? |
| 09 PollConnect | Election; number of operators |
| 10 Booth Readiness | Booths surveyed; which election |
| 11 SNR IoTHub | Fleet size; in daily use? |
| 12 WorkSphere | Used inside SNR Edatas? Is the newer local backend pushed? |
| 13 ATM Guard | Pilot or client deployment? |
| 14–19 | Outcome or usage for each |
| 20 Client demo dashboards | Keep in the portfolio or drop? Were the ICFAI and Sales Flow Insight demos shown to clients? |

## Live links, checked 13 Dec 2026

These are linked as "Open live application" in the project details. Sign-in details are not stored anywhere in the portfolio.

- Working: www.snredatas.com (18), nashik-kumbh-3-d-plans-frontend.vercel.app (01), invexims.snredatas.com (03), certificate-builder-internal.vercel.app (17).
- **Returned 502 Bad Gateway** (server not responding): soe.snredatas.com (05), hrdocsgen.snredatas.com (14), vistlog.snredatas.com (15), visitag.snredatas.com (16). They are still linked. Restart them, or tell me to hide the link until they are back.
- Project 18 now says you designed and built the whole company website on your own, and its status is "In production".

# WareTrack – Warehouse Management System

Assessment implementation for the IIT Bombay Full-Stack Software Engineer design round.

## Repositories and hosted services
- UI repository: add your public GitHub URL after publishing this folder.
- API repository: add your public GitHub URL after publishing the API folder.
- Hosted UI/API: add only after deploying and verifying both services.

## Stack
React + TypeScript, Django REST Framework, SQLite locally / PostgreSQL optionally hosted, JWT, Playwright.

## Local run
Follow `../iitb-warehouse-api/README.md` to create the Python environment, migrate and seed the API, then start it on port 8000.
In this directory:
```powershell
npm install
$env:VITE_API_BASE_URL="http://127.0.0.1:8000"
npm start
```
Open http://127.0.0.1:5173.

## Local demo accounts
If no `EVAL_*` password variables are supplied, local seed uses `LocalDemoPass123!` for the three demo accounts. This is local-only. Hosted accounts must have three different disposable passwords, each 12–128 characters with no whitespace. Never commit hosted passwords.

Usernames: `demo_admin`, `demo_auditor`, `demo_technician`.

## Tests
```powershell
npx playwright install chromium
npm test
```
Default command is `npm test`. Full JSON output is written to `playwright-report.json`; set `PLAYWRIGHT_JSON_OUTPUT_FILE` to override.

## Evaluation setup
API includes `evaluation.json` with idempotent `seed_demo` setup and `/health/` readiness path. The UI maps `VITE_API_BASE_URL`; set it to the hosted or local API origin as appropriate. Evaluation runtime should set the API base URL before starting the UI.

## Documentation and limitations
See `DESIGN.md`, `AI_USAGE.md` and the API repository README. Operations are immediate; no physical hardware, shuttle movement animation, or battery simulation is implemented. Historical values are synthetic seeded snapshots. Hosting and public GitHub publication are not performed by this source archive; complete and verify those steps before submitting.

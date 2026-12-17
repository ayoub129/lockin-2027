# LOCKIN OS — 45-Day Personal Operating System

A private-first, mobile-friendly Next.js dashboard for the **18 December 2026 – 31 January 2027** lock-in plan.

## Included

- All **17 main goals** and their individual milestone checklists, priorities and deadlines.
- An eight-stage execution roadmap (including Day Zero).
- Separate habit checklists for every calendar date (with Sunday recovery logic).
- Updated **9:00–11:00 AM training schedule**, with breakfast and shower after gym.
- Weekly gym split, running, kickboxing, skill development and weight logging.
- KIFKIF, InstaAudit, Ads Vault and Catalog Proof project milestone views and transaction filtering.
- Personal finance center with expected payments, available cash, planned budgets, expenses and income. Budget line items are editable.
- German/Spanish/chess study logs and charts.
- Seven independent weekly performance reviews, each with weighted scores and reflections; create additional weeks without erasing previous entries.
- Daily journal, lock-in rules, editable goal milestones, custom habits, export/import JSON backups, browser-local persistence.
- Optional MongoDB Atlas persistence, behind environment-variable access password and signed HTTP-only session cookie. **No database is required to start.**

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy with GitHub + Vercel

1. Import the repository into Vercel. Framework: **Next.js** (auto-detected), root directory: repository root.
2. Initially, **do not configure any environment variables**. The app works using browser-local storage; no MongoDB connection is attempted.
3. Deploy. Test all navigation, goal checkboxes, dates, expenses and daily logs.
4. Download a JSON backup via **Settings → Export JSON** before changing browsers or clearing local data.

### Enable MongoDB Atlas later (you manage this)

In Vercel → Project Settings → Environment Variables, configure:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/
MONGODB_DB=lockin2027
APP_ACCESS_PASSWORD=<a-long-random-private-password>
SESSION_SECRET=<a-random-secret-with-at-least-32-bytes>
```

Redeploy. `/unlock` becomes the login screen, and the protected `/api/state` endpoint syncs the dashboard to the MongoDB `LockinState` collection. Access is authorized with a signed, HTTP-only, secure, SameSite=Strict cookie. Credentials are never committed and must not be pasted into chat or GitHub.

**Important:** The first successful browser session with MongoDB enabled seeds the remote state from that browser if the database is empty. If you have local progress, enable sync on the SAME browser first, or export and import your JSON backup on that browser before enabling sync.

The repository currently contains baseline personal-planning amounts and goals; **make the repository private** if you don't want those visible. Even in a private repo, enable access protection before placing real financial records into cloud storage. For production use, consider OAuth, rate limiting, session rotation, audit logs and scheduled database backups.

### Local storage vs cloud

- Without MongoDB configured: each browser/device saves its own progress in `localStorage` (`lockin-2027-v1`).
- With MongoDB and login environment configured: the single-user app loads state from MongoDB if present, or initializes it using the current browser's state. Changes sync after a short delay. This is meant for one user, not simultaneous multi-user editing.
- Reconciliations are not automatic: when an expected payment is marked received in the budget planner, do **not** record the same receipt as a second income transaction or the cash total will be double-counted.

## Budget accounting notes

- All amounts in Moroccan dirhams (DH).
- Startup cash: 7,500 DH; expected payments 9,000 DH; planned baseline expenses 29,975 DH. Unknown expenses such as Imilchil, German classes and motorcycle lessons must be added as new budget items.
- The KIFKIF 5,000 DH target is **net profit**, whereas dollar-denominated digital product goals are **gross revenue**. The sales target card is not an accounting profit calculation.
- Business targets and hiking dates are goals, **not guarantees**; project outcomes depend on financing, marketing, processing, conditions and recovery.
- Initial dates and amounts are editable planning estimates.

## Project files

```text
app/
  api/auth/login/route.ts   — private password login
  api/auth/logout/route.ts  — logout
  api/state/route.ts        — optional MongoDB state API
  unlock/page.tsx           — password UI
  globals.css               — complete custom design system
  layout.tsx, page.tsx      — Next.js application entry
components/dashboard.tsx   — full interactive application
lib/seed.ts                — goals, routines, roadmap, habits, budgets and types
lib/auth.ts                — signed cookies
lib/db.ts                  — optional MongoDB connection and schema
middleware.ts              — access gate when configured
public/manifest.webmanifest — installable PWA metadata
public/icon.svg            — app icon
```

## Development checks

Run `npm run build` after installing dependencies. No database is required for a production build. The browser UI is client-rendered and relies on Next.js App Router.
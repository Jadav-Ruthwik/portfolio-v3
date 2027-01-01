# Jadav Ruthwik — Portfolio v3

**Live portfolio:** https://ruthwikjadav.vercel.app/

Independent portfolio redesign, built from the public content of portfolio2.0 and its published resume. The original site and repository remain intact.

## Local development
```bash
npm ci
npm run build
npm run dev
```
Open http://localhost:3000. The static site and project filters work locally; the visitor endpoint requires Vercel's Functions and a private Blob store. A local preview without that backend intentionally displays an unavailable counter, not a fake count.

## Content
- `projects.json`: project catalogue, ordering, technologies and public links.
- `templates/index.html`: semantic layout, education, research, experience, contact.
- `public/style.css`, `public/app.js`: responsive styling and accessible client interactions.
- `public/assets/`: original publicly published portrait and the resume supplied by the portfolio owner.
- `scripts/build.mjs`: renders the project cards into static HTML.

## Visitor count
A Vercel Function reads/writes an integer in a dedicated **private** Vercel Blob store. A short-lived first-party cookie suppresses repeat visits in a 30-minute window, and conditional writes use the stored ETag to avoid lost updates. It counts approximate visits, not verified unique people, and is not a bot-proof analytics system. No IP, email, fingerprint, or per-visitor history is stored.

Connect a private Vercel Blob store to the project, then deploy. Never expose storage credentials or commit environment variables. The counter can be read through GET /api/visits; POST increments only from the same origin on the canonical hostname `ruthwikjadav.vercel.app`. A new storage key starts the count at zero on 1 January 2027; the previous private total is retained separately.

The linked demos are portfolio prototypes where noted. GymTrack's demo uses fictional browser-local data.

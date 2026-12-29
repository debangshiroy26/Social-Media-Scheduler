---
name: codebase-analysis
description: Analyse and document this Social Media Scheduler architecture, module map, and data flow. Use when onboarding, mapping the codebase, updating docs/PROJECT_CONTEXT.md, or when the user asks how the project is structured.
---

# Codebase Analysis

Keep `docs/PROJECT_CONTEXT.md` accurate. Do not rescan the whole tree for routine feature or bug work.

## When to run a full analysis

- First setup of project context.
- User asks for architecture, module map, or "how does X work" across layers.
- A change added/removed a route, model, client, or auth path.

Otherwise: read `docs/PROJECT_CONTEXT.md`, then only the files named for the area in question.

## Workflow

1. Read `docs/PROJECT_CONTEXT.md`.
2. If it already answers the question, stop. Point at the documented files.
3. If architecture changed, inspect only the affected layer:
   - Frontend pages/components/context/API clients
   - Backend routes/controllers/models/config/services
4. Update `PROJECT_CONTEXT.md` in place. Do not create a new doc per change.
5. Never invent modules, endpoints, or collections. Never paste secrets from `.env`.

## What to capture

- Owner of each user flow (login, accounts, schedule, AI composer, songs, publish).
- Dual HTTP clients and which pages use which.
- JWT + `protect` auth, Zernio publish path, Cloudinary media, Spotify search.
- Reusable pieces: `PLATFORMS`, `SavedSong` / `SongRecommendations`, `spotifyPlayer`, `uploadMedia`.

## Output

Update `docs/PROJECT_CONTEXT.md` sections that drifted. Summarize only what changed.

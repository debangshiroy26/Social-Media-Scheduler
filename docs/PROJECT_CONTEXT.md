# Project Context

Indexed from the current source. Do not treat this as a substitute for reading files you will edit. Do not store secrets here.

## 1. Project overview

Social Media Scheduler is a fullstack app for composing, scheduling, and publishing social posts. Users register, connect social accounts through Zernio OAuth, write posts (manually or with Groq AI), optionally attach an image and a 30-second song clip, and schedule them. A server cron publishes due posts through Zernio.

## 2. Technology stack

| Layer | Stack |
| --- | --- |
| Client | React 19, React Router 7, Vite 8, TypeScript, Tailwind CSS 4, Axios, lucide-react, react-hot-toast |
| Server | Express 5, TypeScript (tsx/nodemon), Mongoose 9, JWT, bcrypt, Multer, node-cron, Axios |
| Data | MongoDB (URI in `server/.env`) |
| Integrations | Groq chat, Pollinations image gen, Cloudinary uploads, Spotify search, iTunes previews, Audius stream fallback, Zernio social publish |
| Deploy (client) | Vercel SPA rewrite (`client/vercel.json`) |

Root `package.json` only lists `react-hot-toast`. Real apps live in `client/` and `server/`.

## 3. Directory structure

```
Social-Media-Scheduler/
  client/                 Vite React app
    src/pages/            Home, Login, Dashboard, Accounts, Scheduler, AIComposer
    src/components/       Layout, Sidebar, song + account UI, marketing Home/*
    src/context/          AuthContext
    src/api.ts            leftover fetch helper (unused by pages)
    src/api/axios.ts      Axios instance (all app pages)
    src/spotifyPlayer.ts  shared HTMLAudioElement clip player
  server/
    server.ts             Express entry
    routes/ controllers/ models/ middlewares/
    config/               db, multer, cloudinary, spotify, zernio, storage
    services/             schedulerService (cron publisher)
  design.md               visual language
  docs/PROJECT_CONTEXT.md this file
```

Ignored: `node_modules`, `.env`, `server/uploads/`. No `docs/` besides this file existed before setup.

## 4. Application architecture

Monorepo-style two-package app, not a monorepo tool.

- Browser talks to Express `/api/*`.
- Vite dev server proxies `/api` and `/uploads` to `http://localhost:3001`.
- Server default `PORT` is 3000 if env is unset; this machine commonly sets `PORT=3001`.
- Axios `baseURL` is `import.meta.env.VITE_API_BASE_URL` or `http://localhost:3000` — a port mismatch causes 404/HTML from another app on 3000. App pages (including AI Composer) use this client.
- `client/src/api.ts` is an unused fetch helper (`VITE_API_URL` or relative). Relative `/api` POSTs on the Vercel SPA rewrite return 405.

## 5. Frontend architecture

- `main.tsx`: `BrowserRouter` + `AuthProvider` + `App`.
- Public routes: `/` (marketing), `/login` (login/register toggle).
- Authenticated shell: `Layout` (`Navigate` to `/login` if no token). Nested: `/dashboard`, `/accounts`, `/schedule`, `/ai-composer`.
- Page state is local React state. No Redux/TanStack Query.
- Theme: `dark` class on `<html>`, `ThemeToggle` in `theme.tsx`, tokens in `global.css`.
- Design reference: `design.md` (void-black surfaces, purple accent, pill buttons).

Pages:

- `Dashboard.tsx` — stats from posts/accounts/activity (Axios).
- `Accounts.tsx` — list/connect/disconnect; OAuth return query params trigger Zernio sync.
- `Scheduler.tsx` — compose form (platforms, content, media, optional songs, date/time) + Upcoming/Published queues.
- `AIComposer.tsx` — Groq generation, optional image, song modal, schedule modal.

## 6. Backend architecture

`server.ts` loads dotenv, connects Mongo, enables CORS + JSON, serves `/uploads`, mounts routers, starts cron, then a catch-all 500 handler.

| Mount | Router | Notes |
| --- | --- | --- |
| `/api/auth` | `authRoutes` | register, login (public) |
| `/api/oauth` | `socialAuthRoutes` | Zernio connect URL + sync (`protect`) |
| `/api/accounts` | `accountRoutes` | CRUD-ish account list (`protect`) |
| `/api/posts` | `postRoutes` | generate, songs, schedule (`protect`, multer on POST `/`) |
| `/api/activity` | `activityRoutes` | recent logs (`protect`) |

Controllers own business logic. There is no separate service layer except `schedulerService.ts`.

## 7. Database architecture

Mongoose models (no migrations):

- **User** — `name`, `email` unique, hashed `password`, optional `zernioProfileId`.
- **Account** — `user`, `platform` enum (twitter/linkedin/facebook/instagram + page variants), `handle`, `zernioAccountId`, `status` connected/disconnected, `avatarUrl`.
- **Post** — `user`, `content`, `mediaUrl`/`mediaType`, `platforms[]`, `songs[]` (id, name, artists, album, image, url, durationMs, startSec, previewUrl), `scheduledFor`, `status` draft/scheduled/published/failed.
- **Generation** — AI drafts: `prompt`, `content`, media, `tone`, `songs[]` (same song shape).
- **ActivityLog** — `POST_PUBLISHED` / `AI_REPLY`, description, optional `relatedPost`.

## 8. Authentication and authorization

- Register/login return `{ _id, name, email, token }`. JWT signed with `JWT_SECRET` (sign falls back to `"fallback_secret"`; **verify uses `JWT_SECRET` only** — missing secret breaks protected routes).
- Token TTL: 30 days. Payload: `{ id }`.
- `protect` reads `Authorization: Bearer`, loads user without password, sets `req.user`.
- Client: `login()` stores `user` JSON and `token` separately in `localStorage`, sets Axios default header.
- `isAuthenticated` is `!!token`.
- Axios sends the token via `AuthContext` default header. The unused fetch helper in `api.ts` still has a 401 logout path.
- There is no role system. All protected data is scoped by `req.user._id`.

## 9. API communication and data flow

**Login** → JWT → `AuthContext` → Axios default header.

**AI generate** (`POST /api/posts/generate`): Groq JSON copy; optional Pollinations image uploaded via Cloudinary `uploadImage`; Spotify recommendations from the prompt; document saved as `Generation`.

**Song pick (composer)**: `GET /api/posts/songs/search?q=&generationId=` (requires an existing generation). Save: `POST /api/posts/generations/songs`.

**Song pick (scheduler compose)**: `GET /api/posts/songs` (defaults) or `?q=` (search). Selected songs go on `POST /api/posts` as JSON (or FormData field `songs`).

**Schedule from AI Composer**: Axios JSON `POST /api/posts` with content, platforms, scheduledFor, status `scheduled`, optional mediaUrl/mediaType, `songs`.

**Schedule from Scheduler page**: `multipart/form-data` via Axios (content, platforms JSON, scheduledFor, status, optional file, optional songs JSON). Files go through Multer memory storage then `saveMedia` → Cloudinary.

**Publish**: every 5 seconds, `Post.find({ status: "scheduled", scheduledFor: { $lte: now } })`. Requires a connected Zernio account for each platform. Public `https` media URLs are passed through; localhost uploads are omitted. Success → `published` + `ActivityLog`. Failure or missing account → `failed`.

**Accounts**: `GET /api/oauth/:platform/url` returns Zernio connect URL; after redirect, client calls `/api/oauth/sync`.

## 10. State management

- Auth: React context + `localStorage`.
- Theme: `localStorage.theme`.
- Domain data: fetched per page into `useState`. Scheduler refetches when a scheduled time is due (timeout/interval).
- Playback: module singleton in `spotifyPlayer.ts` (`playClip`, `stopPlayback`, `stopOwnedPlayback`, `useSpotifyPlayer`).

## 11. Important files and responsibilities

| File | Responsibility |
| --- | --- |
| `client/src/context/AuthContext.tsx` | Session restore, login/logout, Axios header |
| `client/src/api/axios.ts` | Axios instance |
| `client/src/api.ts` | leftover fetch helper (unused) |
| `client/src/pages/AIComposer.tsx` | Generate, song modal, schedule-from-generation |
| `client/src/pages/Scheduler.tsx` | Manual compose, song picker, queues |
| `client/src/components/SongRecommendations.tsx` | Search/select/trim/save or `onPick` |
| `client/src/spotifyPlayer.ts` | 30s clip playback |
| `client/src/components/Layout.tsx` | Auth gate + chrome |
| `server/server.ts` | App bootstrap |
| `server/middlewares/authMiddleware.ts` | JWT `protect` |
| `server/controllers/postController.ts` | Generate, songs, list, schedule |
| `server/controllers/authController.ts` | Register/login |
| `server/controllers/socialAuthController.ts` | Zernio OAuth URL + sync |
| `server/controllers/accountControllers.ts` | List/add/disconnect accounts |
| `server/services/schedulerService.ts` | Cron publisher |
| `server/config/spotify.ts` | Spotify search + iTunes preview attach |
| `server/config/cloudinary.ts` | Signed Cloudinary upload |
| `server/config/zernio.ts` | Zernio SDK client |

## 12. Shared utilities and reusable modules

- `PLATFORMS` in `assets.tsx` (twitter, linkedin, facebook, instagram).
- `SavedSong` for compact playable rows (composer cards, scheduler queues).
- `SongRecommendations` for modal picker (composer save-to-generation vs scheduler `onPick`).
- `uploadMedia` / `uploadImage` for Cloudinary.
- `searchSpotifyTracks(query, limit, broaden)`.
- `dummyPostsData` in `assets.tsx` is unused marketing/demo data, not the live API.

## 13. Coding conventions

- TypeScript ESM. Server imports use `.js` specifiers (`../config/db.js`).
- Express handlers: `async (req, res): Promise<void>`, `{ message }` errors, try/catch per controller.
- React: default-export page components, named helpers, Tailwind utility classes, `createPortal` for modals.
- Mixed quote/semicolon style already in the tree; match the file you edit.
- Client lint: ESLint 10 + typescript-eslint + react-hooks. Server has no eslint script.

## 14. Environment configuration

**Server (`server/.env`) — names only:** `PORT`, `MONGODB_URI`, `JWT_SECRET`, `ZERNIO_API_KEY`, `GROQ_API_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, optional `CLOUDINARY_URL`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`. `LEONARDO_API_KEY` may appear in env but is unused in current source.

**Client (`client/.env`):** `VITE_API_BASE_URL` (Axios). Optional unused `VITE_API_URL` remains only if the fetch helper is called.

Never copy values into git, docs, or chat.

## 15. Build and execution commands

```bash
# client
cd client && npm run dev      # Vite
npm run build                 # tsc -b && vite build
npm run lint
npx tsc -p tsconfig.app.json --noEmit

# server
cd server && npm run server   # nodemon + tsx
npm start                     # tsx server.ts
npx tsc --noEmit
```

This workspace typically runs client on `http://localhost:5173` and API on `http://localhost:3001`.

## 16. Testing strategy

There is **no** Jest/Vitest/Playwright/Cypress suite. Verification is typecheck, lint (client), manual browser flows, and occasional direct `fetch` to the API. Do not claim automated tests exist.

## 17. Important architectural decisions

- **Axios for app APIs.** Login, Dashboard, Accounts, Scheduler, AI Composer, and SongRecommendations use `client/src/api/axios.ts` (`VITE_API_BASE_URL`). Production client builds must set that to the Express host; a relative `/api` POST on the Vercel SPA rewrite returns 405.
- **Generations vs Posts**: AI drafts are `Generation` documents. Scheduling copies content/media/songs onto a `Post`.
- **Song clips are 30 seconds** (`startSec` + player `CLIP_MS`). Spotify does not supply full commercial files; previews come from Spotify/`preview_url` or iTunes, with Audius as a best-effort full-track match in the player.
- **Composer song search is gated** on `generationId`. Scheduler song search is not.
- **Publishing is Zernio-only**. Unresolved connected accounts mark the post `failed` rather than retrying forever.
- **Media must be a public HTTPS URL** for Zernio; Cloudinary is the hosting path. Local `/uploads` is still statically served for legacy files.
- **JWT verify has no fallback secret**. `JWT_SECRET` must be set in `server/.env` or every protected route returns 401.
- **Open CORS** (`app.use(cors())`). Fine for local/dev; do not document it as locked-down authz.
- **Cron every 5 seconds** with an in-process `running` flag — single Node process assumed.

## Skills index

- `.cursor/skills/codebase-analysis/SKILL.md`
- `.cursor/skills/feature-development/SKILL.md`
- `.cursor/skills/bug-fixing/SKILL.md`
- `.cursor/skills/code-review/SKILL.md`

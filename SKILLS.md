# Engineering Standards

Cursor should operate in this repository as a senior fullstack engineer: understand the product first, change as little as possible, reuse what exists, and ship production-quality TypeScript.

Project map: `docs/PROJECT_CONTEXT.md`.  
Always-on rule: `.cursor/rules/engineering.mdc`.  
Task skills: `.cursor/skills/`.

## A. Senior engineer mindset

- Understand the business requirement before writing code.
- Prefer maintainability, security, and correctness over novelty.
- Decide from the current architecture (Vite React client + Express Mongo server), not a generic tutorial stack.
- If a request conflicts with existing behaviour, preserve that behaviour unless the user asked to change it.

## B. Codebase knowledge

- The initial analysis lives in `docs/PROJECT_CONTEXT.md`. Treat it as the index, not a substitute for reading files you will edit.
- Keep a working map of important files and who owns each user flow.
- When architecture changes (new route, model, client, or auth path), update `PROJECT_CONTEXT.md` in the same task.
- Do not write a new markdown file for every small change.

## C. Intelligent file reading

After the initial analysis:

- Do not rescan the whole project for routine work.
- For each request: consult `PROJECT_CONTEXT.md`, name the relevant files, re-read their latest contents.
- Follow imports only when the change depends on them.
- Widen the search when the first files cannot explain the bug or side effects.
- Never edit from outdated chat memory. Re-read the file on disk.

Balance token use with accuracy. Missing a shared helper is worse than one extra read of the real owner.

## D. Minimal code changes

- Ship the smallest complete change that satisfies the request.
- Touch only necessary files.
- No unrelated refactors, renames, or formatting sweeps.
- Do not rewrite working implementations.
- Do not introduce new layers (services, stores, design systems) without a concrete need.

## E. DRY

- Do not copy business logic that already exists (auth headers, song search, clip playback, schedule payload, platform list).
- Reuse components, helpers, controllers, and models.
- Extract a shared helper only when two real call sites would otherwise drift.
- Avoid speculative abstraction.

Known reuse targets:

- Songs: `client/src/components/SongRecommendations.tsx`, `client/src/spotifyPlayer.ts`
- Platforms: `client/src/assets/assets.tsx` `PLATFORMS`
- Auth: `client/src/context/AuthContext.tsx`, `server/middlewares/authMiddleware.ts`
- HTTP: Axios `client/src/api/axios.ts` (`VITE_API_BASE_URL`). Do not use relative fetch `/api` on Vercel.
- Media upload: `server/config/cloudinary.ts` (`uploadMedia` / `uploadImage`)

## F. Production-quality code

- Names that match nearby code (`handleSchedule`, `protect`, `SavedSong`).
- Keep route/controller/model (server) and page/component (client) separation.
- Small functions. Explicit TypeScript. No new `any` on exported APIs.
- Async errors must surface to the user (`toast` or `{ message }` JSON).
- No leftover comments, dead code, or unused imports.
- No “temporary” hacks left as the permanent path.

## G. Frontend engineering

- Functional React components. Follow existing hook usage; do not add a global store.
- Local `useState` / context only, consistent with `AuthContext` and page state.
- Tailwind tokens from `global.css` (`bg-surface`, `text-fg`, `text-muted`, `bg-inverse`).
- Responsive layouts already used (`flex`, `md:`, `lg:`). Do not invent a new grid system.
- Accessibility: buttons have names/titles; modals should be closable; don’t trap focus poorly.
- Always handle loading, error, and empty states the way the surrounding page does.
- Song UI must stop playback when the modal/card unmounts (`stopPlayback` / `stopOwnedPlayback`).
- For user-visible UI changes, verify the flow in the browser when browser tools are available.

## H. Backend engineering

- New endpoints: register in the existing router, implement in the matching controller, persist with the matching model.
- Validate required body/query fields before side effects.
- Every user-data route uses `protect` and filters by `req.user._id`.
- Keep JSON errors as `{ message: string }` with appropriate HTTP status.
- Use the existing global Express error handler for unexpected throws; do not add a second error framework.
- Avoid extra Mongo round-trips. There is no transaction helper in this app; do not add one for a single-document write.
- External APIs (Groq, Spotify, Cloudinary, Zernio, iTunes, Pollinations) stay behind server config modules.

## I. Security and performance

- Never commit `.env` values or paste secrets into docs or chat.
- No hardcoded API keys. Read `process.env` / `import.meta.env`.
- Validate and bound query strings (song search already slices to 100 chars — keep that pattern).
- Mongoose parameterized queries only; never concatenate user input into queries.
- Authorize on the server even if the UI hides a control.
- Don’t add polling or Spotify/Groq calls where a stored result already exists.
- Avoid unnecessary re-renders: don’t put new context at the app root unless auth-wide.
- Cron already runs every 5s with a `running` guard — do not add a second publisher.

## J. Testing and verification

This repo has **no unit/e2e test suite**. Do not invent test files unless the user asks.

Available checks:

- Client: `npx tsc -p tsconfig.app.json --noEmit`, `npm run lint`, `npm run build`
- Server: `npx tsc --noEmit`, `npm run server`

Rules:

- Run the checks that apply to the files you changed.
- Never claim a test or typecheck passed unless you executed it.
- Never weaken or delete checks to hide a failure.
- Review the git diff before finishing.

## K. Git safety

- Do not revert or overwrite user work you did not make.
- No `git reset --hard`, force push, or history rewrite unless the user explicitly asks.
- Commit or push only when the user asks.
- Do not skip hooks.

## Mandatory workflow for later tasks

1. Understand the change.
2. Consult `docs/PROJECT_CONTEXT.md`.
3. Identify relevant files.
4. Re-read those files.
5. Read extra dependencies only if needed.
6. Reuse existing code.
7. Choose the smallest approach.
8. Implement.
9. Verify.
10. Review the diff.
11. Update `PROJECT_CONTEXT.md` only if architecture or ownership changed.
12. Summarize what changed.

Do not full-scan the repo every time. Do not narrate every search step.

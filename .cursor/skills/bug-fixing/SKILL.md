---
name: bug-fixing
description: Diagnose and fix bugs in this Social Media Scheduler by tracing the real execution path and applying the smallest reliable change. Use when something is broken, 404/401/CORS, playback, scheduling, auth, or generation fails.
---

# Bug Fixing

## Workflow

1. Capture the failing surface: page, API path, status, and user action.
2. Read `docs/PROJECT_CONTEXT.md` to pick the owning files. Do not grep the whole repo first.
3. Trace the live path (UI handler → client → route → controller → model/external API).
4. Confirm the root cause with current file contents and, when useful, a real request or UI step.
5. Apply the smallest fix at the correct layer. Do not paper over symptoms (fake success, swallow errors, skip auth).
6. Check nearby readers of the same state (example: songs on Generation vs Post; Axios vs fetch auth).
7. Verify the reported case and the adjacent path that shares the code.
8. Add a regression test only if this repo already has a test harness for that layer (it currently does not).

## Common failure classes in this app

- **404/405 on `/api/*`**: Vite proxy vs `PORT` vs Axios `VITE_API_BASE_URL` (defaults to 3000). Relative `/api` POST on the Vercel SPA rewrite is 405.
- **Logged out on AI Composer**: `api.ts` 401 handler vs missing `JWT_SECRET` on verify vs token stored in `localStorage.token` not `user.token`.
- **Song keeps playing**: player is a module singleton; stop on modal close / card unmount / upcoming→published.
- **Scheduled post missing song**: `schedulePost` must persist `songs`; Scheduler cards read `post.songs`.
- **Publish never happens**: cron in `schedulerService.ts` requires connected Zernio accounts for every selected platform.

## Constraints

- Do not change unrelated behaviour to make a fix look clean.
- Do not rewrite a module when a one-file correction is enough.
- Never claim a fix works unless you verified it.

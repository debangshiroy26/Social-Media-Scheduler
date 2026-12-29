---
name: feature-development
description: Implement new features in this Social Media Scheduler with minimal diffs that reuse existing React pages, Express controllers, and Mongo models. Use when adding product functionality, UI, APIs, or integrations.
---

# Feature Development

## Workflow

1. Restate the requirement in product terms.
2. Read `docs/PROJECT_CONTEXT.md` and locate the owning files.
3. Re-read those files. Follow imports only as needed.
4. Prefer extending existing pages, controllers, and components over new stacks.
5. Plan the smallest set of files. Implement that plan only.
6. Cover loading, error, empty, and auth-gated states the same way nearby code does.
7. Typecheck/lint the touched packages. For UI, verify the changed flow in the browser when tools exist.
8. Review the diff. Update `PROJECT_CONTEXT.md` only if architecture or file ownership changed.

## Reuse first

| Need | Existing owner |
| --- | --- |
| Auth header / session | `AuthContext`, `protect`, `client/src/api.ts` or `api/axios.ts` |
| Schedule a post | `Scheduler.tsx`, `AIComposer.tsx` `handleSchedule`, `schedulePost` |
| Songs | `SongRecommendations.tsx`, `spotifyPlayer.ts`, `/api/posts/songs*` |
| AI copy/image | `generatePost`, Groq + Pollinations + `uploadImage` |
| Social publish | `schedulerService.ts`, Zernio |
| Platforms | `client/src/assets/assets.tsx` `PLATFORMS` |
| Toasts | `react-hot-toast` |

## Constraints

- Match the HTTP client already used on that page.
- Keep JWT user scoping (`req.user._id`) on every new protected write.
- Do not add a new state library, CSS framework, or ORM.
- Do not commit unless asked.

---
name: code-review
description: Review diffs in this Social Media Scheduler for correctness, security, duplication, and architecture fit. Use when the user asks for a code review, PR review, or audit of local changes.
---

# Code Review

Review only actual code. Cite `path:line`. Do not list hypothetical issues as confirmed bugs.

## Process

1. Determine the diff base (uncommitted, branch, or named files).
2. Read the changed files fully, then their immediate callees if behaviour is unclear.
3. Check `docs/PROJECT_CONTEXT.md` so comments match how this app actually works.
4. Report findings, then residual risk. No filler praise.

## Look for

- Logic errors and broken edge cases (empty lists, missing token, null `previewUrl`, due posts).
- Security: secrets in source, missing `protect`, writes without `req.user._id`, unsanitized HTML, open CORS assumptions.
- Auth/client mismatch: Axios default header vs fetch `Authorization`; 401 logout in `api.ts`.
- Duplication of song UI, schedule payload, or Spotify search.
- New libraries or folders that bypass Express controllers / React pages.
- Weak types (`any` on new public APIs), swallowed errors, missing loading/error UI.
- Playback leaks when song UI unmounts.
- Backward compatibility of Mongo schemas (`Post.songs`, `Generation.songs`).
- Tests: this repo has no unit suite; do not demand files that do not exist. Do require the author ran typecheck/lint when those apply.

## Report format

```
path:line: severity: problem. Fix.
```

Severity: `blocker` | `high` | `medium` | `low`. Skip style nits that do not change meaning.

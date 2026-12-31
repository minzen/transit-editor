# Project State

Last updated: 2026-12-31
Verified implementation: segment preview routing fix on `fix/segment-preview-routing`, based on `3eb5e97`.
Base commit: `3eb5e97` on `develop`; fix verified in the working tree (uncommitted)

This is the short-lived handoff record for continuing work on another computer. Update it at the end of a work session and after pulling changes. Detailed feature documentation belongs in `README.md`; durable rationale belongs in `DECISIONS.md`.

## Current state

- The browser-based React/TypeScript transit map editor is functional and documented in `README.md`.
- The shared integration branch is `develop`; feature work starts from `develop` and is merged back through a pull request.
- Label improvements and roadmap cleanup start from `5bfd75f` on `develop`.
- Outstanding roadmap items are now tracked in `TODO.md`; completed roadmap history remains in Git.

## Active work

Segment preview routing fix on `fix/segment-preview-routing` (uncommitted, ready for review against `develop`): the segment-drawing preview previously showed a straight 45°-snapped ray, while `addSegment` commits a smart octolinear L-shaped route with a 90° bend. The preview now mirrors the committed route: when the pointer hovers another station (within `PREVIEW_STATION_HOVER_RADIUS` world units), `computeSegmentPreviewPoints` (src/editor/segmentPreview.ts) returns the same `createSmartOctolinearPath` route `addSegment` will create, including obstacle avoidance; otherwise it falls back to the straight snapped hint. `PreviewLine` now renders a points array via `buildRoundedPolylinePath`, matching `SegmentLayer` rendering. The hover radius is fixed in world units (like the station hit circles) rather than derived from viewport zoom, to respect the no-ref-during-render lint rule and the imperative viewport update architecture.

## Verification

Verified on 2026-12-31 with Node.js 24:

- `npm test -- --maxWorkers=2`: 39 files, 443 tests passed.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed (bundle-size advisory).
- `npm run e2e -- e2e/editor-interactions.spec.ts --project=chromium`: 15 passed.

## Blockers and handoff notes

- None currently recorded.
- Do not record local secrets or machine-specific paths here.

## End-of-session checklist

1. Update the active work, next step, blockers, and verification results above.
2. Reconcile item statuses in `TODO.md`.
3. Record any durable choice in `DECISIONS.md`.
4. Commit these files with the related work and push the branch after receiving user confirmation.


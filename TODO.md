# Project TODOs

This is the shared backlog and work-in-progress list. Keep entries small enough to finish on one branch. Link an issue or pull request when one exists.

Status markers:

- `[ ]` planned
- `[~]` in progress
- `[x]` completed
- `[-]` dropped

## In progress

Segment preview routing fix is verified on `fix/segment-preview-routing` (uncommitted); ready for review against `develop`. Next action: user confirmation to commit and push.

When starting an item, move it here and add its branch name and immediate next action. Reflect that same focus in `STATE.md`.

## Next

No prioritized items are currently recorded.

## Later

- [ ] Include shapes as obstacles in segment auto-routing; current routing considers only other station centers (former roadmap 6.2).

## Recently completed

- [x] Make the segment-drawing preview mirror the committed smart octolinear route (L-shaped 90° bends, obstacle avoidance) when hovering a target station; straight snapped hint otherwise (2026-12-31).

- [x] Fix mobile station-routing browser regression with a viewport-relative fixture and exact per-step movement assertions; 30 desktop/mobile interaction tests pass.

- [x] Keep station connections at exact 45° multiples during dragging and keyboard movement, preserving freeform behavior and undo/redo (2026-09-18).

- [x] Extend automatic station label placement from four cardinal positions to all eight compass positions (former roadmap 6.1).
- [x] Recompute label placement incrementally for the affected neighborhood after station movement; retain the on-demand placement action (former roadmap 6.1).

- [x] Retire the improvements roadmap and preserve its remaining label-placement and routing work in this backlog (2026-09-18).
- [x] Fix 45°/90° bend dragging using neighboring vertices and valid parallel-axis handling; add regression tests (2026-09-18).

- [x] Add repository-based handoff records for state, TODOs, and decisions (2026-08-30).

Keep only a short recent history here; Git preserves older completed items.


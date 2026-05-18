---
name: architecture-zoom-out
description: Use before refactoring large screens, tangled state, heavy controllers/components, or unclear module boundaries in mobile or frontend projects.
---

# Architecture Zoom Out

## Purpose

Decide whether a structural change is needed, where the boundary should be, and what must remain untouched.

This skill keeps architecture work from becoming broad, risky rewrites.

## When To Use

- A controller, component, widget, view model, store, provider, or module is too large.
- UI, state, data loading, navigation, persistence, analytics, and side effects are mixed together.
- A feature has been repeatedly patched and still keeps breaking.
- A refactor is being considered but the safe boundary is unclear.
- A new abstraction is proposed and needs validation.

## When Not To Use

- The task is a narrow UI parameter, copy, icon, or configuration fix.
- A refactor has already been approved with clear boundaries.
- The user explicitly wants a small patch and no structural review.

## Steps

1. Describe the current structure.
2. Map responsibilities by file, component, or module.
3. Identify coupling points.
4. Identify data and state ownership.
5. Identify user flows that must not regress.
6. Evaluate candidate boundaries.
7. Reject abstractions that do not reduce real complexity.
8. Recommend a minimal sequence.
9. Separate structural changes from behavior changes.

## Output Requirements

Return:

- Current structure facts
- Responsibility map
- Coupling points
- Candidate boundaries
- Recommended sequence
- Non-goals
- Risks
- Regression paths
- Whether refactoring is worth doing now

## Forbidden Actions

- Do not refactor just for tidiness.
- Do not mix structural cleanup with behavior changes without explicit approval.
- Do not introduce abstractions that only forward parameters.
- Do not rewrite validated flows to make the structure look cleaner.
- Do not solve a one-line bug with a module redesign.

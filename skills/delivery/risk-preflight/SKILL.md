---
name: risk-preflight
description: "Before diagnosis or implementation of a sensitive flow, identify invariants and recovery boundaries. Pair with diagnosis for purchase restoration or entitlement failures, identity, permissions, launch, data capture, feature flags and storage."
---

# Risk Preflight

## Purpose

Define what can change, what must not change, and what must be verified before touching a high-risk flow.

This skill prevents a local fix from becoming an accidental behavior rewrite.

## When To Use

- The task touches launch, onboarding, auth, permissions, billing, checkout, subscription, user identity, data capture, local storage, cache migration, feature flags, remote config, or irreversible actions.
- A small visual or text change sits inside a critical user path.
- The user asks to look at risk, boundaries, or rollback before implementation.
- The change may affect platform review, payment, privacy, data integrity, or user recovery.

## When Not To Use

- The change is a clearly isolated copy, color, or spacing fix outside risky flows.
- The work is only documentation and does not change product behavior.
- A current preflight already covers the exact scope.

## Steps

1. State the goal.
2. State non-goals.
3. Identify risky flows and why they are risky.
4. Identify current behavior that must be preserved.
5. Define allowed changes.
6. Define explicitly forbidden changes.
7. Propose the smallest safe approach.
8. List required regression paths.
9. List blockers that must be resolved before implementation.

## Output Requirements

Return:

- Goal
- Non-goals
- Risk zones
- Behavior to preserve
- Allowed changes
- Forbidden changes
- Minimal approach
- Regression paths
- Blockers
- Go / no-go judgment

## Forbidden Actions

- Do not write code during preflight.
- Do not rewrite flow logic unless the user explicitly asked for that.
- Do not change product meaning to avoid a bug.
- Do not merge refactoring with behavior changes.
- Do not continue if a critical unknown blocks safe implementation.

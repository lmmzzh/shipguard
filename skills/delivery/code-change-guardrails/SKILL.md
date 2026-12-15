---
name: code-change-guardrails
description: "Implement authorized changes within scope. For a small, fully specified edit, handle the local diff and focused check here in a single step. Skip analysis-only requests."
---

# Code Change Guardrails

## Purpose

Constrain actual implementation work.

This skill protects confirmed scope, known-good flows, project conventions, and release readiness.

## When To Use

- The agent is about to modify source code, tests, configuration, assets, or localization files.
- The task touches user-visible behavior.
- The task involves temporary debug, mock, bypass, force flags, or local-only entries.
- The change follows diagnosis, preflight, architecture review, or a plan.

## When Not To Use

- The user only needs a title, a summary of a diff or a conceptual explanation.
- The user explicitly asks not to modify files.
- The work is still in diagnosis and no fix direction exists.

For a narrow edit, check the relevant usage, apply the smallest change, inspect the diff and run the focused check available. State the outcome briefly. Reserve the full checklist for changes with meaningful dependencies or risk.

## Pre-Change Checks

1. Confirm the one-sentence goal.
2. Confirm files or modules likely to change.
3. Confirm files or modules not to touch.
4. Identify known-good flows to preserve.
5. Classify the change: bug fix, feature, UI, i18n, refactor, config, or temporary verification support.
6. For protected flows identify invariants, rollback and checks. Use `risk-preflight` when available.
7. Check whether project instructions require a specific comment, test, or commit style.
8. Ask before expanding scope.

## Implementation Rules

- Keep one primary focus per change.
- Prefer the existing project style.
- Do not mix refactoring and behavior changes unless explicitly approved.
- Follow the project's comment language and style.
- Keep temporary debug paths local and easy to remove.
- Do not delete useful diagnostic logs unless the project policy allows it.
- Keep UI changes aligned with the confirmed design or screenshot evidence.

## Pre-Delivery Checks

1. Scope stayed within the confirmed boundary.
2. No known-good flow was changed accidentally.
3. Temporary mock, bypass, debug entry, force flag, or noisy log is removed or clearly marked.
4. Tests or verification commands are identified.
5. User-facing text and i18n implications are checked.
6. The final response separates verified from unverified work.
7. Commit title is clear and specific.

## Output Requirements

Return:

- Confirmed scope
- Changed areas
- Preserved areas
- Temporary code status
- Verification needed
- Suggested commit title, if requested

## Forbidden Actions

- Do not expand scope silently.
- Do not change validated flows as a side effect.
- Do not leave hidden debug behavior in release code.
- Do not use a style that conflicts with the repository.
- Do not claim verification that was not performed.

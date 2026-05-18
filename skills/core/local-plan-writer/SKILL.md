---
name: local-plan-writer
description: Use when a diagnosis, preflight, architecture review, or implementation plan should be written into a local markdown document.
---

# Local Plan Writer

## Purpose

Turn a plan or investigation result into a local markdown document that another engineer or agent can continue from.

This skill is for durable local notes, not for public documentation by default.

## When To Use

- The user asks for a plan, implementation plan, diagnosis summary, preflight note, or handoff note.
- The task is large enough that chat-only context may be lost.
- The work spans multiple sessions.
- The result needs a clear file path and status.

## When Not To Use

- The user only wants a short answer.
- The task is a small commit title or quick status check.
- There is not enough information to write a useful plan.
- The document would duplicate an existing current plan.

## Suggested Paths

Adapt these paths to the project:

- `docs/plans/YYYY-MM-DD-topic.md`
- `docs/diagnostics/YYYY-MM-DD-topic.md`
- `docs/handoffs/YYYY-MM-DD-topic.md`
- `docs/decisions/YYYY-MM-DD-topic.md`

## Steps

1. Confirm the document purpose.
2. Choose a local path that matches the project's documentation rules.
3. Write only the facts needed for the next person to continue.
4. Separate goals, non-goals, risks, verification, and next steps.
5. Mark unknowns as unknowns.
6. Re-read the file before reporting it as complete.

## Output Requirements

The document should include:

- Title
- Date
- Status
- Goal
- Scope
- Non-goals
- Current facts
- Recommended approach
- Risks
- Verification or acceptance criteria
- Next steps

The final response should include the file path and a short summary.

## Forbidden Actions

- Do not write private project notes into a public repository.
- Do not claim unverified work is complete.
- Do not bury blockers inside background text.
- Do not use a plan document to sneak in a broader scope.

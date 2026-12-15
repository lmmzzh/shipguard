---
name: handoff
description: "Hand off work to another person or session, keeping observed evidence separate from unrun checks. Skip one-line status and commit title requests."
---

# Handoff

## Purpose

Summarize what happened, what changed, what did not change, what was verified, and what remains risky.

This skill reduces context loss between sessions.

## When To Use

- A work session has produced code, docs, decisions, or investigation results.
- Another agent or engineer may continue later.
- The task is paused before completion.
- The user asks for a summary, handoff, or next-step note.
- Release readiness or residual risk needs to be clear.

## When Not To Use

- Nothing meaningful happened.
- The user only asked a narrow factual question.
- The work is still in active investigation and no current state can be summarized.

## Steps

1. List what changed.
2. List what explicitly did not change.
3. List verification performed.
4. List unverified items.
5. List risks and open questions.
6. Identify the best next entry point.
7. Include relevant file paths, commands, and issue links when available.

## Output Requirements

Return:

- Summary
- Changed files or areas
- Not changed
- Verified
- Not verified
- Risks
- Next entry point
- Suggested next action

## Forbidden Actions

- Do not hide unverified work.
- Do not describe planned work as completed work.
- Do not omit risky areas because they are uncomfortable.
- Do not include private logs or customer data in public handoffs.

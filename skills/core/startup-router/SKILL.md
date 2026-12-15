---
name: startup-router
description: "Choose the next step when the intent, scope or risk of a mobile or frontend task is unclear. Skip straightforward questions, exact commit titles and already-scoped small edits."
---

# Startup Router

## Purpose

Identify the smallest useful next action. Choosing a workflow does not authorize an edit.

## When to use

A request could reasonably mean investigation, planning, implementation or verification, or it crosses a high-risk boundary. A screenshot alone may not say which action the user wants.

## When not to use

A clear instruction already names the next action. Answer a simple question or supply the requested title directly. Do not repeat routing on every turn.

## Steps

1. Separate what the user wants to understand from what they authorize changing. Retain all explicit exclusions. Check which skills are actually available, including project-specific equivalents.
2. Pick one next action from the table. Mention an additional skill only for a distinct need. A matching installed specialist may replace a general skill.
3. Read only the chosen skill. If it is missing, follow the fallback directly and describe the limitation. Never claim to have invoked an absent skill.

| Condition | Optional installed skill | Fallback without that skill |
| --- | --- | --- |
| Auth, billing, permissions, identity, launch, storage or remote controls | `risk-preflight` | Identify owner, invariant, rollback and required regression paths before a change. |
| Unknown cause, intermittent failure | `diagnose-loop` | Record trigger, expected and observed results, trace the write, propose one discriminating check. Diagnosis stays read-only. |
| Design, states or multiple screens | `figma-ui-delivery` | Group screens by state ownership and layout, plan representative screenshots. |
| Locale expansion | `i18n-baseline-rollout` | Lock keys, arguments, plural forms and display constraints. |
| Unclear module ownership | `architecture-zoom-out` | Compare a local change with one structural alternative. |
| User requested a durable plan | `local-plan-writer` | Save only the requested document when authorized. Otherwise answer in chat. |
| Implementation authorized | `scope-declaration` then `code-change-guardrails` | Reuse confirmed scope, capture existing differences and keep the edit local. |
| A declared change is ready | `scope-audit` then `verification-loop` | Compare with the starting point and verify only the affected behavior. |
| A decision, rejected direction or verification result matters later | `judgement-log` | Preserve the reason and evidence in the authorized record, or summarize in chat. |
| Work is being transferred | `handoff` | Separate changes, evidence, uncertainty and next action. |

## Output requirements

Return the goal, authorized phase, main risk and one useful next action. Ask only about a missing decision that materially changes what can proceed.

## Forbidden actions

Do not modify files during routing, promote read-only analysis to implementation, or load every skill in a pack. Do not invent a requirement for a second confirmation when the user already provided clear scope.

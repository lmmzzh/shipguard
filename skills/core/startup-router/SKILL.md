---
name: startup-router
description: Use before starting a mobile or frontend task when the goal, scope, risk level, or next workflow is unclear.
---

# Startup Router

## Purpose

Route a task into the right workflow before an agent starts changing files.

This skill prevents a broad request from turning into premature implementation. It classifies the task, identifies the likely risk level, and chooses the next skill.

## When To Use

- A task starts without a clear scope.
- The request may be diagnosis, planning, code change, verification, or handoff.
- The task may touch a risky user flow.
- The user mentions screenshots, logs, regressions, flaky behavior, design files, i18n, or release readiness.
- The agent is not sure whether to investigate, plan, implement, or verify first.

## When Not To Use

- The user asks a narrow factual question.
- The task is already fully scoped and low risk.
- Another skill has already routed the work.
- The user explicitly asks for a final answer without workflow setup.

## Steps

1. Restate the user-visible goal in one sentence.
2. Identify the task type: diagnosis, architecture, code change, UI delivery, i18n, verification, handoff, or documentation.
3. Identify confirmed scope and possible out-of-scope areas.
4. Identify risk level: low, medium, or high.
5. List missing context that blocks safe progress.
6. Select the next skill.
7. State whether implementation can start now.

## Routing Guide

- Use `risk-preflight` for high-risk flows such as launch, onboarding, billing, auth, permissions, data capture, cache migration, checkout, feature flags, or irreversible actions.
- Use `diagnose-loop` when the root cause is unclear.
- Use `architecture-zoom-out` when structure, ownership, or module boundaries are unclear.
- Use `figma-ui-delivery` for design-to-implementation work across screens or screen families.
- Use `i18n-baseline-rollout` for localization keys, source text, placeholders, long text, or multi-locale rollout.
- Use `code-change-guardrails` before implementation.
- Use `verification-loop` after implementation.
- Use `handoff` when another engineer or agent needs to continue.

## Output Requirements

Return:

- Goal
- Task type
- Confirmed scope
- Non-goals
- Risk level
- Recommended next skill
- Missing context
- Whether implementation can start

## Forbidden Actions

- Do not modify files during routing.
- Do not hide uncertainty.
- Do not expand scope without user confirmation.
- Do not treat a high-risk task as a routine code change.
- Do not skip verification planning for user-facing work.

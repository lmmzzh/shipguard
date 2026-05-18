---
name: diagnose-loop
description: Use before changing code when a mobile or frontend bug, crash, performance issue, flaky state, or device/browser difference needs evidence-based diagnosis.
---

# Diagnose Loop

## Purpose

Build an evidence chain before implementation.

This skill helps an agent avoid guessing, overfixing, or changing the wrong layer.

## When To Use

- The root cause is unclear.
- The issue involves crashes, freezes, jank, flicker, flaky behavior, state mismatch, data mismatch, navigation errors, or layout instability.
- The behavior differs by device, simulator, browser, build mode, environment, or user state.
- Logs, screenshots, recordings, reports, or traces need interpretation.
- A previous fix did not solve the issue.

## When Not To Use

- The issue is a confirmed one-line typo or copy fix.
- The user has already provided a complete root-cause analysis and asks only for implementation.
- The task is only planning, handoff, or release notes.

## Steps

1. Describe the symptom in user-visible terms.
2. Capture the reproduction path.
3. Identify affected surfaces and likely layers.
4. Separate facts from assumptions.
5. Create hypotheses with evidence needed for each.
6. Inspect code, logs, diffs, screenshots, traces, or relevant docs.
7. State what the evidence proves and does not prove.
8. Identify ruled-out causes.
9. Decide whether there is enough evidence to implement.
10. Recommend the smallest fix direction.

## Output Requirements

Return:

- Symptom
- Reproduction path
- Affected scope
- Evidence
- Hypotheses
- Ruled-out causes
- Root-cause judgment
- Minimal fix direction
- Required verification
- Missing evidence, if any

## Forbidden Actions

- Do not treat guesses as conclusions.
- Do not modify core logic before the evidence supports it.
- Do not widen the task into unrelated cleanup.
- Do not ignore environment, device, browser, or build-mode differences.
- Do not claim the root cause is proven if evidence only narrows probability.

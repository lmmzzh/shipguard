---
name: scope-audit
description: "Audit a declared scope against a baseline when reviewing ambiguous, high-risk or multi-owner changes. Skip simple file listings and routine local edits."
---

# Scope Audit

## Purpose

Determine which changes can actually be attributed to this task and which violate its boundary.

## When to use

Files changed under a declaration, a handoff needs a scope review or several tasks share a working tree.

## When not to use

A read-only question or a general correctness review has no declared change to audit. With no starting evidence, report that limitation and an inventory only.

## Steps

1. Retrieve the original scope, exclusions, baseline and subsequent amendments. Check the project root relative to the Git root.
2. Inspect staged, unstaged, untracked, renamed and deleted paths. Include commits since the recorded start. Use a separate repository-wide view to spot sibling projects. Compare contents with the baseline, not only the latest commit.
3. Partition the affected paths into current task, inherited only, independently attributed parallel work, tool state and unknown. Give each path one primary category. Flag overlap separately when the same file had earlier edits. For overlapping hunks, use baseline evidence or mark attribution unknown.
4. Check task paths against exact files or slash-delimited directory prefixes. Deny wins. Inspect the actual change for forbidden behavior even inside allowed paths. List each violation once and identify all reasons.
5. Report missing files, unavailable diffs or an incomplete index. Incomplete evidence or uncertain overlap prevents a clean conclusion. A mere change in another project is not proof of a violation.

## Output requirements

Give the baseline, category counts and paths, overlap, declared versus changed paths, every confirmed violation, potential violations requiring ownership evidence and one next action. Keep private details local. Verification of behavior is a separate step.

## Forbidden actions

Do not expand an allowance to hide a violation. Do not stage, restore or delete another contributor's work, or silently classify unidentified files as task-owned. Retain evidence and ask for the smallest missing decision before any corrective edit beyond scope.

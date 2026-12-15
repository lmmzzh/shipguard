---
name: scope-declaration
description: "Capture allowed changes, behavior to preserve and a starting snapshot for an authorized multi-file or risky change. Skip read-only work and fully scoped low-risk edits."
---

# Scope Declaration

## Purpose

Define a reviewable boundary that survives pre-existing edits and handoffs.

## When to use

A change spans paths or owners, touches a protected behavior, or needs an explicit record against which later changes can be checked.

## When not to use

The request is analysis or review only, a small edit is already fully bounded, or this exact change has a current declaration. Reuse valid user instructions.

## Steps

1. Quote the relevant authorization and restate one outcome. Separate edit permission from publish, deploy, delete and data migration permission.
2. Name exact project-relative files or narrow directory prefixes. Keep behavioral restrictions verbatim. A path allowance never overrides an explicit prohibition.
3. Before editing, record the project root relative to its repository, revision or absence of a commit, staged, unstaged and untracked paths. For dirty files preserve a local patch or content digest and enough context to attribute hunks later. Avoid sharing source or secrets.
4. State observable acceptance criteria, how each will be checked and who can confirm any external result.
5. Proceed inside clear existing authorization. Ask only if a missing or conflicting fact changes scope. Preserve the original baseline if a later instruction changes the boundary.

## Output requirements

Give a short declaration with the goal, allowed paths, excluded behaviors, baseline, checks and unresolved decisions. Use the supplied scope declaration template only when a durable record is requested. The declaration may stay in chat.

## Forbidden actions

Do not widen paths to include a whole repository, mark tests passed in advance, reset another person's changes or assume the same authorization for unrelated work.

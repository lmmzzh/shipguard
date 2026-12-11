---
name: scope-declaration
description: Use before an agent changes any file, to write down what this round may touch, what it must not touch, and how the change will be accepted.
---

# Scope Declaration

## Purpose

Turn "what this round may change" from an implicit expectation into an explicit, checkable record before any file is edited.

Without a written scope, drift is hard to catch: the diff looks plausible, and nobody can say which file was never authorized.

## When To Use

- The agent is about to create, modify, rename, or delete files.
- A plan or preflight exists and now needs to become an executable boundary.
- The task touches more than one file or directory.
- The user wants the change to be reviewable against an agreed boundary.

## When Not To Use

- The work is read-only analysis, diagnosis, or review.
- The task is a single-file fix whose scope is already stated in the request.
- A current declaration already covers this exact round.

## Steps

1. Restate the goal in one sentence.
2. List the files or directory prefixes this round is allowed to change.
3. List what must not change, in the user's own words, including behaviour that must stay identical.
4. List acceptance criteria that can be judged true or false.
5. Record the current version control position, so this round can be separated from earlier uncommitted work.
6. Ask the user to confirm the declaration before editing anything.

## Output Requirements

Return:

- Goal, in one sentence
- Allowed paths
- Do-not-touch list, kept as the user phrased it
- Acceptance criteria
- Baseline position
- Explicit request for confirmation

## Forbidden Actions

- Do not start editing before the declaration is confirmed.
- Do not declare a whole source root, a wildcard covering unrelated modules, or "everything under the app" as the allowed scope. A scope that wide cannot detect drift.
- Do not rewrite the user's do-not-touch list into paths the user did not name. Keep the original wording.
- Do not carry a previous round's declaration forward without re-confirming it.
- Do not treat an acceptance criterion as satisfied because the code was written.

---
name: scope-audit
description: Use after an agent has changed files, to reconcile the actual changes against the declared scope and report every out-of-scope change as a countable item.
---

# Scope Audit

## Purpose

Make drift visible after the fact, in numbers rather than impressions.

An agent cannot be prevented from writing an unauthorized file. It can be held to a written boundary: every changed file is either inside the declared scope or it is a violation, and violations are listed one by one.

## When To Use

- Files were changed under a declared scope.
- The user is about to review, stage, or commit a diff.
- Several rounds of work are uncommitted and it is unclear which round a file belongs to.
- The user asks whether the agent stayed inside the agreed boundary.

## When Not To Use

- No scope was declared for this round. Declare first, then audit.
- The work was read-only.
- The diff is being audited for correctness rather than boundary compliance. Use a review skill for that.

## Steps

1. Collect the actual changed files from version control, including untracked files.
2. Compare each file against the declared allowed paths.
3. List every file that no declared path covers. Do not summarize, do not group, do not drop entries.
4. List every file that touches the do-not-touch list, even when it is also inside the allowed scope.
5. Separate tool-managed state files from product changes, so the tool's own writes do not look like violations.
6. Report the counts: declared paths, changed files, out-of-scope files, do-not-touch hits.
7. State what must happen before the change can be accepted: update the declaration, or revert the file.

## Output Requirements

Return:

- Declared scope, as written
- Changed files, with counts
- Out-of-scope files, one line each
- Do-not-touch hits, one line each
- Counts for all of the above
- The single next action

## Forbidden Actions

- Do not report "mostly within scope" or any other summary in place of the file list.
- Do not silently add a file to the allowed scope to make the audit pass. Changing the declaration is the user's decision.
- Do not revert or fix an out-of-scope change without saying so first.
- Do not treat an empty violation list as proof that the change is correct. It only proves the boundary held.

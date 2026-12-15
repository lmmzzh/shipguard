# SUB-01 · Replace a subscription screen

[简体中文](sub-01.zh-CN.md) · [First session](../docs/quick-start.md)

All names and files are fictional. Use this exercise with Core alone.

> First assess the display replacement. Preserve purchase, restore, eligibility, remote selection and fallback behavior. Only after approval may the view change.

## Before editing

Read the entry and the old fallback. Identify the source of entitlement state and the coordinator responsible for purchase and restore. Do not update an entitlement or remove a fallback. In a planning-only turn, report unknowns and stop.

## Once the view edit is authorized

The [declaration](../templates/scope-declaration.md) allows only `Demo/Paywall/View.swift`. Baseline A already contains an edit in `Docs/Notes.md`. Another contributor owns `OtherApp/Theme.swift`. Test each branch independently.

| Input | Decision | Evidence to keep |
| --- | --- | --- |
| Analysis only | No writes | Entry, protected behavior and gaps |
| View changes against A | Continue to verification | One task path, one pre-existing path and one separately attributed path |
| Also edit `Demo/Billing/Eligibility.swift` | Pause acceptance | List the new violation. Preserve all existing edits. |
| A new Podfile edit after the review | Review again | Previous check and new diff, with separate IDs |

Run an [audit](../templates/scope-audit.md) against A. If the view file now changes eligibility, flag that behavior even when every path is allowed. Treat uncertain attribution as unknown.

## Example handoff

- Observed in the fixture: one display file changed. Earlier notes are still present.
- Not executed: a target build, transaction recovery, fallback routing and device checks.
- Decision D1: keep the existing fallback pending runtime evidence. If a subsequent test invalidates D1, append a new [decision](../templates/judgement-log.md) referencing it.

Optional companions: [project setup](https://github.com/lmmzzh/codex-workflow-kit/tree/main/examples/ios-app-sample/tasks/01-high-risk-subscription-change), [iOS matrix](https://github.com/lmmzzh/ios-ai-collaboration-skills/blob/main/examples/sub-01.md), [executable change review](https://github.com/lmmzzh/patchtrail/tree/main/examples/sub-01).

## Follow-up exercise · Review a disputed diff

Use [this synthetic audit](sub-01.audit.json) with a second baseline. Group six unique paths without double-counting the one overlapping edit.

| Category | Evidence | Action |
| --- | --- | --- |
| Task · 2 | New label and a changed eligibility check | Hold acceptance for the billing edit. Flag the earlier view hunk as overlap. |
| Inherited · 1 | Notes already present at A | Preserve them. |
| Parallel · 1 | A separate owner confirmed the theme change | Keep it outside this task. |
| Tool · 1 | Local generator receipt | Keep it private. |
| Unknown · 1 | No evidence for the copy change | Request attribution. Avoid assigning blame. |

At 09:00 a reviewer expects the flag-off route to work from inspection (D1). At 09:15 a simulated manual observation contradicts it (D2). Append D2, cite D1 and reopen the fallback check. Neither event verifies purchases. The [offline tests](../tests/decisions.test.mjs) validate this answer key. Agent behavior needs a separate session.

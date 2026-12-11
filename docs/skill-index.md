# Skill Index

Use this index to choose the smallest set of ShipGuard skills for a task.

## Recommended Packs

| Pack | Use When | Skills |
|---|---|---|
| Core Pack | Most mobile app changes, and frontend app changes with similar delivery risks | `startup-router`, `scope-declaration`, `risk-preflight`, `code-change-guardrails`, `scope-audit`, `verification-loop`, `judgement-log`, `handoff` |
| Diagnosis Pack | Bug cause is unclear | `startup-router`, `diagnose-loop`, `risk-preflight`, `code-change-guardrails`, `verification-loop`, `handoff` |
| UI Pack | Figma or UI delivery | `figma-ui-delivery`, `architecture-zoom-out`, `verification-loop`, `handoff` |
| i18n Pack | Localization or copy key changes | `i18n-baseline-rollout`, `verification-loop`, `handoff` |
| Full Pack | You are building a complete local agent workflow | all skills |

Start with the Core Pack unless the task clearly needs a specialized pack.

The same pack definitions are available as manifests:

- [core](../packs/core.json)
- [diagnosis](../packs/diagnosis.json)
- [ui](../packs/ui.json)
- [i18n](../packs/i18n.json)
- [full](../packs/full.json)

## Core Skills

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| startup-router | `skills/core/startup-router` | The task entry is unclear and the agent needs to choose a workflow | Task type, risk level, next skill |
| local-plan-writer | `skills/core/local-plan-writer` | A plan should be saved locally before implementation | Local markdown plan |
| handoff | `skills/core/handoff` | Another agent or engineer may continue the work | Handoff summary with verified and unverified items |
| scope-declaration | `skills/core/scope-declaration` | The agent is about to change files | Goal, allowed paths, do-not-touch list, acceptance criteria, baseline |
| scope-audit | `skills/core/scope-audit` | Files were changed under a declared scope | Out-of-scope files, do-not-touch hits, counts, next action |
| judgement-log | `skills/core/judgement-log` | A person made a decision the repository cannot record | Review note, abandoned approach with reason, or verification result |

## Delivery Skills

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| risk-preflight | `skills/delivery/risk-preflight` | A change may touch risky user flows, launch paths, auth, payments, subscriptions, permissions, state, storage, or critical UI | Scope, do-not-touch area, rollback and verification plan |
| diagnose-loop | `skills/delivery/diagnose-loop` | A bug is unclear, intermittent, environment-specific, or log-dependent | Diagnosis path, evidence, likely causes, next checks |
| architecture-zoom-out | `skills/delivery/architecture-zoom-out` | The change may affect module boundaries, data flow, state ownership, or large refactors | Architecture review and implementation sequence |
| code-change-guardrails | `skills/delivery/code-change-guardrails` | The agent is about to modify code | Files to touch, files not to touch, forbidden shortcuts, verification expectations |
| verification-loop | `skills/delivery/verification-loop` | The agent is about to claim a fix is done | Verified evidence, unverified risks, remaining checks |

## Specialized Skills

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| figma-ui-delivery | `skills/specialized/figma-ui-delivery` | Implementing or reviewing Figma-driven UI | Page grouping, implementation order, visual verification plan |
| i18n-baseline-rollout | `skills/specialized/i18n-baseline-rollout` | Changing localization keys, strings, placeholders, or multi-language files | Baseline language, key consistency checks, rollout risks |

## How To Choose

Use this simple rule:

```text
Unclear task -> startup-router
About to change files -> scope-declaration
Risky flow -> risk-preflight
Unclear bug -> diagnose-loop
Large structure change -> architecture-zoom-out
About to edit code -> code-change-guardrails
Files changed under a declared scope -> scope-audit
About to say done -> verification-loop
A person made a decision -> judgement-log
Another person or agent may continue -> handoff
Figma UI -> figma-ui-delivery
i18n -> i18n-baseline-rollout
```

Do not use every skill by default.

Use the smallest set that makes the task safer and clearer.

## What To Adapt

Before using a skill in a real project, adapt:

- project-specific build commands
- test commands
- simulator, emulator, browser, or real-device checks
- risky flows
- protected files or directories
- local documentation paths
- team handoff format

Never add private project facts to the public ShipGuard repository.

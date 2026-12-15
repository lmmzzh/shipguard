# Skill index

[简体中文](skill-index.zh-CN.md) · [Quick start](quick-start.md) · [Compatibility](compatibility.md)

Choose Core for a first session, Diagnosis for an unclear symptom, UI for a design handoff or i18n for language work. Full is the inventory. Install one copy of each selected folder. The lists below come directly from the pack manifests.

<!-- pack:start -->
| Pack | Count | Members |
| --- | --- | --- |
| [core](../packs/core.json) | 8 | [startup-router](../skills/core/startup-router/SKILL.md), [scope-declaration](../skills/core/scope-declaration/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [scope-audit](../skills/core/scope-audit/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [judgement-log](../skills/core/judgement-log/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [diagnosis](../packs/diagnosis.json) | 6 | [startup-router](../skills/core/startup-router/SKILL.md), [diagnose-loop](../skills/delivery/diagnose-loop/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [ui](../packs/ui.json) | 6 | [startup-router](../skills/core/startup-router/SKILL.md), [figma-ui-delivery](../skills/specialized/figma-ui-delivery/SKILL.md), [architecture-zoom-out](../skills/delivery/architecture-zoom-out/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [i18n](../packs/i18n.json) | 5 | [startup-router](../skills/core/startup-router/SKILL.md), [i18n-baseline-rollout](../skills/specialized/i18n-baseline-rollout/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [full](../packs/full.json) | 13 | [startup-router](../skills/core/startup-router/SKILL.md), [scope-declaration](../skills/core/scope-declaration/SKILL.md), [local-plan-writer](../skills/core/local-plan-writer/SKILL.md), [judgement-log](../skills/core/judgement-log/SKILL.md), [handoff](../skills/core/handoff/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [diagnose-loop](../skills/delivery/diagnose-loop/SKILL.md), [architecture-zoom-out](../skills/delivery/architecture-zoom-out/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [scope-audit](../skills/core/scope-audit/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [i18n-baseline-rollout](../skills/specialized/i18n-baseline-rollout/SKILL.md), [figma-ui-delivery](../skills/specialized/figma-ui-delivery/SKILL.md) |
<!-- pack:end -->

## Skills by source folder

The following groups describe where files live. For installation use the pack table above. Core draws from both the core and delivery directories. The local plan writer is optional.

### Core directory

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| startup-router | `skills/core/startup-router` | The task entry is unclear and the agent needs to choose a workflow | Task type, risk level, next skill |
| local-plan-writer | `skills/core/local-plan-writer` | The user asks to save a local plan | Local markdown plan |
| handoff | `skills/core/handoff` | Another agent or engineer may continue the work | Handoff summary with verified and unverified items |
| scope-declaration | `skills/core/scope-declaration` | A nontrivial edit needs a baseline and a shared boundary | Goal, allowed paths, do-not-touch list, acceptance criteria, baseline |
| scope-audit | `skills/core/scope-audit` | Files were changed under a declared scope | Out-of-scope files, do-not-touch hits, counts, next action |
| judgement-log | `skills/core/judgement-log` | A person made a decision the repository cannot record | Review note, abandoned approach with reason, or verification result |

### Delivery directory

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| risk-preflight | `skills/delivery/risk-preflight` | A change may touch risky user flows, launch paths, auth, payments, subscriptions, permissions, state, storage, or critical UI | Scope, do-not-touch area, rollback and verification plan |
| diagnose-loop | `skills/delivery/diagnose-loop` | A bug is unclear, intermittent, environment-specific, or log-dependent | Diagnosis path, evidence, likely causes, next checks |
| architecture-zoom-out | `skills/delivery/architecture-zoom-out` | The change may affect module boundaries, data flow, state ownership, or large refactors | Architecture review and implementation sequence |
| code-change-guardrails | `skills/delivery/code-change-guardrails` | The agent is about to modify code | Files to touch, files not to touch, forbidden shortcuts, verification expectations |
| verification-loop | `skills/delivery/verification-loop` | The agent is about to claim a fix is done | Verified evidence, unverified risks, remaining checks |

### Specialized directory

| Skill | Path | Use When | Main Output |
|---|---|---|---|
| figma-ui-delivery | `skills/specialized/figma-ui-delivery` | Implementing or reviewing Figma-driven UI | Page grouping, implementation order, visual verification plan |
| i18n-baseline-rollout | `skills/specialized/i18n-baseline-rollout` | Changing localization keys, strings, placeholders, or multi-language files | Baseline language, key consistency checks, rollout risks |

## How To Choose

Use this simple rule:

```text
Unclear task -> startup-router
Nontrivial authorized edit with scope to record -> scope-declaration
Risky flow -> risk-preflight
Unclear bug -> diagnose-loop
Large structure change -> architecture-zoom-out
About to edit code -> code-change-guardrails
Files changed under a declared scope -> scope-audit
Dedicated review of implemented behavior -> verification-loop
A person made a decision -> judgement-log
Another person or agent may continue -> handoff
User requests a saved plan -> local-plan-writer
Figma UI or design grouping -> figma-ui-delivery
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

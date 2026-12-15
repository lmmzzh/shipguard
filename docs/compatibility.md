# Pick one owner for each job

[简体中文](compatibility.zh-CN.md) · [Pack index](skill-index.md)

A pack lists available skills. A request selects the smallest relevant subset. The standalone [Workflow Kit](https://github.com/lmmzzh/codex-workflow-kit) installs three defaults. [iOS Skills](https://github.com/lmmzzh/ios-ai-collaboration-skills) can supply platform-specific checks. [PatchTrail](https://github.com/lmmzzh/patchtrail) supplies file evidence.

| Job | ShipGuard | Existing alternative |
| --- | --- | --- |
| Context and scope | scope-declaration | Keep one current-task-capsule or project-task-capsule. A capsule alone does not authorize an edit. |
| Risk | risk-preflight | high-risk-preflight or ios-high-risk-preflight |
| Diagnose | diagnose-loop | ios-diagnose-loop |
| Implement | code-change-guardrails | ios-code-change-guardrails |
| UI | figma-ui-delivery | figma-page-family-planner or ios-ui-page-family-planner |
| Localization | i18n-baseline-rollout | Kit's optional **same name**, or ios-i18n-baseline-rollout |
| Verify | verification-loop | ios-verification-loop |
| Transfer | handoff | handoff-retrospective or development-handoff-retrospective |

Before installing, inventory the skill name, folder, repository, revision and file digest in project and personal locations. Compare contents before adding files. Preserve local edits. Keep one general localization source active, even with nested paths. If the optional Kit copy exists, omit the ShipGuard copy or choose it explicitly after comparing both. Do not silently rename, replace or delete a user's version.

With Kit defaults, add startup-router, scope-declaration, code-change-guardrails, scope-audit, verification-loop and judgement-log. Reuse Kit's preflight and handoff. For native iOS, prefer the relevant specialist for its phase. Re-run discovery in a fresh session. A listed name is not proof of execution.

Core alone omits diagnosis, architecture, Figma, localization and saved-plan specialists. Follow the fallback in [startup-router](../skills/core/startup-router/SKILL.md) or select the required folder from the index.

## Reproduce the inventory

With Codex CLI 0.177.4, an isolated skills listing found 5 Kit, 13 ShipGuard and 10 iOS entries. Keeping them under three separate folders produced 28 entries and 27 distinct names, including two enabled copies of `i18n-baseline-rollout`.

For a lean native project, try the three Kit defaults and six ShipGuard choices above. Add `ios-diagnose-loop`, `ios-ui-page-family-planner` and `ios-i18n-baseline-rollout`. This combination yielded twelve enabled entries and twelve unique names. Start with fewer when possible. Check the [study notes](../evaluations/README.md) for how discovery differs from a recommendation.

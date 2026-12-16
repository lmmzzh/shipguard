# ShipGuard

[简体中文](README.zh-CN.md) · [v0.2.1](https://github.com/lmmzzh/shipguard/releases/tag/v0.2.1) · [First session](docs/quick-start.md) · [All packs](docs/skill-index.md) · [Changes](CHANGELOG.md)

**Set the scope. Check the diff.** Give a coding agent a clear boundary for mobile and frontend work, then review what actually changed.

[![The paywall title changed. Purchase and restore still need device tests.](assets/shipguard.gif)](examples/sub-01.md)

> Replace the subscription view. Preserve purchase, restore and eligibility. Analyze first.

| Moment | What a useful answer looks like |
| --- | --- |
| Before editing | Identify the entry and fallback. Keep billing semantics unchanged. |
| Reviewing the diff | Separate the allowed view edit from a prior notes edit. Flag any change in eligibility. |
| Handoff | List observed results, unknowns and the next check. Never infer device testing from a diff. |

[Walk through all four outcomes](examples/sub-01.md) · [Try a stale response diagnosis](examples/anonymized-mobile-bug-diagnosis.md) · [Plan a UI handoff](examples/anonymized-ui-delivery-plan.md)

## Try Core

Download `shipguard-core-v0.2.1.zip` from the [release](https://github.com/lmmzzh/shipguard/releases/tag/v0.2.1) or use this checkout. The ZIP contains a flat `skills/` directory, its source manifest and license. The paths below refer to the full source tree.

Copy the selected folders into a test project's `.agents/skills/`, one directory per skill. Skip existing copies. Start a fresh session and try the request above. For the first step expect a read-only assessment. A simple title request needs no workflow.

<!-- pack:start -->
1. [startup-router](skills/core/startup-router/SKILL.md) · `skills/core/startup-router`
2. [scope-declaration](skills/core/scope-declaration/SKILL.md) · `skills/core/scope-declaration`
3. [risk-preflight](skills/delivery/risk-preflight/SKILL.md) · `skills/delivery/risk-preflight`
4. [code-change-guardrails](skills/delivery/code-change-guardrails/SKILL.md) · `skills/delivery/code-change-guardrails`
5. [scope-audit](skills/core/scope-audit/SKILL.md) · `skills/core/scope-audit`
6. [verification-loop](skills/delivery/verification-loop/SKILL.md) · `skills/delivery/verification-loop`
7. [judgement-log](skills/core/judgement-log/SKILL.md) · `skills/core/judgement-log`
8. [handoff](skills/core/handoff/SKILL.md) · `skills/core/handoff`
<!-- pack:end -->

Choose the smallest useful subset. A missing specialist has a fallback in [startup-router](skills/core/startup-router/SKILL.md). These are instructions for agents. File writes and verification still require the host's controls and real evidence. No package-manager installation is needed.

## Adoption

- [Use with Codex](docs/use-with-codex.md) · [Upgrading and removing](docs/quick-start.md) · [Project-specific settings](docs/how-to-adapt-to-your-project.md)
- [Mixing skill sources](docs/compatibility.md) · [Privacy](docs/privacy-and-sanitization.md) · [Routing evaluation](evaluations/README.md)
- [Declaration](templates/scope-declaration.md) · [Audit](templates/scope-audit.md) · [Decision log](templates/judgement-log.md)

Need repository setup? Use [Workflow Kit](https://github.com/lmmzzh/codex-workflow-kit). For native platform checks see [iOS Skills](https://github.com/lmmzzh/ios-ai-collaboration-skills). [PatchTrail](https://github.com/lmmzzh/patchtrail) records file evidence. Each can run independently.

## Maintenance

Run `node scripts/check-packs.mjs` and `python3 scripts/check_docs.py`. Edit [pack manifests](packs) first, then refresh generated lists with `node scripts/check-packs.mjs --write`. Review the [release checklist](docs/release-checklist.md) and [contribution guide](CONTRIBUTING.md). [MIT](LICENSE).

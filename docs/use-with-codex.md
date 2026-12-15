# Use ShipGuard with Codex

[简体中文](use-with-codex.zh-CN.md) · [First session](quick-start.md)

In a trusted project use `.agents/skills/<name>/SKILL.md`. Inspect existing project and user skills for clashes. Copy only missing folders. Do not place a category level like `core` in place of the skill name.

<!-- pack:start -->
1. [startup-router](../skills/core/startup-router/SKILL.md) · `skills/core/startup-router`
2. [scope-declaration](../skills/core/scope-declaration/SKILL.md) · `skills/core/scope-declaration`
3. [risk-preflight](../skills/delivery/risk-preflight/SKILL.md) · `skills/delivery/risk-preflight`
4. [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md) · `skills/delivery/code-change-guardrails`
5. [scope-audit](../skills/core/scope-audit/SKILL.md) · `skills/core/scope-audit`
6. [verification-loop](../skills/delivery/verification-loop/SKILL.md) · `skills/delivery/verification-loop`
7. [judgement-log](../skills/core/judgement-log/SKILL.md) · `skills/core/judgement-log`
8. [handoff](../skills/core/handoff/SKILL.md) · `skills/core/handoff`
<!-- pack:end -->

## First prompt

`Use $startup-router to classify this request. Review the proposed UI-only change without editing files.`

An explicit invocation checks availability. To test automatic routing, retry the task in a fresh session without naming the skill. Record recommendation and observed evidence separately.

- Analysis ends after a finding and its uncertainty. A saved document requires a request for one.
- A confirmed low-risk edit may go straight to focused implementation. Preserve earlier work and check the affected path.
- Before a sensitive change, identify who controls the behavior, then verify normal and fallback paths.
- If an optional specialist is missing, use the [router fallback](../skills/core/startup-router/SKILL.md) or install just that directory.

See [compatibility](compatibility.md) before expanding the set. A skill cannot block writes or establish runtime correctness.

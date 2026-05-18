# Quick Start

ShipGuard is a skill library, not a CLI or package-manager tool.

You start by copying a small pack of skills into your agent's local skills directory, then adapting project-specific details such as build commands, risky flows, verification commands, and documentation paths.

## 1. Start With The Core Pack

If you are not sure what to install first, start with the Core Pack:

```text
skills/core/startup-router
skills/delivery/risk-preflight
skills/delivery/code-change-guardrails
skills/delivery/verification-loop
skills/core/handoff
```

This pack gives an agent a lightweight delivery flow:

```text
classify the task
-> check risk
-> guard code changes
-> verify the result
-> hand off cleanly
```

## 2. Copy The Skills

Copy each selected skill folder into your agent's local skills directory.

Each folder must keep its `SKILL.md` file:

```text
startup-router/
  SKILL.md
risk-preflight/
  SKILL.md
code-change-guardrails/
  SKILL.md
verification-loop/
  SKILL.md
handoff/
  SKILL.md
```

If your agent requires a different directory layout, keep the skill content but follow that agent's local skill installation rules.

For Codex, see [Use With Codex](use-with-codex.md).

## 3. Try The First Prompt

After copying the Core Pack, try this prompt in a real coding task:

```text
Use ShipGuard startup-router to classify this task before changing code.
```

If the task touches a risky user flow, continue with:

```text
Use ShipGuard risk-preflight before making code changes.
```

Before implementation, ask:

```text
Use ShipGuard code-change-guardrails for this change.
```

Before claiming the work is done, ask:

```text
Use ShipGuard verification-loop and separate verified evidence from remaining risk.
```

When another engineer or agent may continue the task, ask:

```text
Use ShipGuard handoff to summarize what changed, what was verified, what remains risky, and where to continue.
```

## 4. Adapt To Your Project

Before using ShipGuard in a real project, adapt the copied skills.

At minimum, update:

- project build commands
- test commands
- simulator, emulator, browser, or device checks
- high-risk user flows
- protected directories
- documentation paths
- handoff location
- team-specific verification expectations

Do not copy private project facts into this public repository.

Keep private project names, internal paths, screenshots, logs, analytics keys, customer data, and product strategy in your private workspace.

For adaptation guidance, read [How to Adapt ShipGuard to Your Project](how-to-adapt-to-your-project.md).

## 5. Pick Another Pack When Needed

Use the Core Pack first. Add other skills only when the task needs them.

Diagnosis tasks:

```text
skills/delivery/diagnose-loop
```

Architecture or large refactor tasks:

```text
skills/delivery/architecture-zoom-out
skills/core/local-plan-writer
```

Figma or UI delivery:

```text
skills/specialized/figma-ui-delivery
```

i18n or localization work:

```text
skills/specialized/i18n-baseline-rollout
```

For a full list, read [Skill Index](skill-index.md).

## 6. What ShipGuard Does Not Do

ShipGuard does not prove that code is correct.

It does not replace:

- builds
- tests
- simulator, emulator, browser, or real-device checks
- product review
- security review
- human judgment

ShipGuard helps an agent work with clearer scope, risk, verification, and handoff.

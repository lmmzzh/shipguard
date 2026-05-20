# Use ShipGuard With Codex

This page explains a manual setup path for using ShipGuard skills with Codex.

ShipGuard is not a package-manager install. Do not run `npm install shipguard`, `npx shipguard`, or `pip install shipguard`.

## 1. Start With Core Pack

For most mobile app tasks, and frontend app tasks with similar delivery risks, copy the Core Pack:

```text
skills/core/startup-router
skills/delivery/risk-preflight
skills/delivery/code-change-guardrails
skills/delivery/verification-loop
skills/core/handoff
```

Copy these folders into your Codex local skills directory according to your local Codex setup.

Keep each `SKILL.md` file inside its folder.

## 2. First Prompt

Start a task with:

```text
Use ShipGuard startup-router to classify this task before changing code.
```

If the task is high risk, continue with:

```text
Use ShipGuard risk-preflight before making code changes.
```

Before implementation:

```text
Use ShipGuard code-change-guardrails and keep the edit scope narrow.
```

Before accepting the result:

```text
Use ShipGuard verification-loop and tell me what is verified, what is not verified, and what evidence supports the result.
```

For handoff:

```text
Use ShipGuard handoff and include changed scope, verified evidence, unresolved risks, and the next entry point.
```

## 3. Adapt The Skills

Before using ShipGuard in a real project, customize the copied skills for your workspace.

Update:

- build commands
- test commands
- quality gates
- simulator, emulator, browser, or device checks
- high-risk user flows
- protected files and directories
- documentation paths
- handoff output location

Example project-specific replacements:

```text
Run tests -> replace with your real test command
Run build -> replace with your real build command
High-risk flow -> replace with auth, payment, subscription, onboarding, routing, or other real project risks
Docs path -> replace with your local plan or handoff directory
```

## 4. Recommended Codex Workflow

For a normal task:

```text
startup-router
-> risk-preflight if needed
-> code-change-guardrails
-> verification-loop
-> handoff if needed
```

For an unclear bug:

```text
startup-router
-> diagnose-loop
-> risk-preflight if the likely fix touches risky flows
-> code-change-guardrails
-> verification-loop
-> handoff
```

For UI work:

```text
startup-router
-> figma-ui-delivery
-> code-change-guardrails
-> verification-loop
-> handoff
```

For i18n work:

```text
startup-router
-> i18n-baseline-rollout
-> code-change-guardrails
-> verification-loop
-> handoff
```

## 5. Do Not

Do not copy private project details into this public repository.

Do not add:

- internal project names
- private paths
- logs
- screenshots
- Figma file names
- analytics keys
- customer data
- product strategy
- real business flows

Do not treat `verification-loop` as proof that the business behavior is correct.

It only helps separate verified evidence from remaining risk.

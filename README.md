# ShipGuard

[中文说明](README.zh-CN.md)

Mobile-first Agent Skills for AI-assisted app delivery.

ShipGuard is a mobile-first set of small, composable agent skills for engineers shipping real apps with AI coding agents. It focuses on the parts that often break real delivery: unclear scope, risky user flows, weak diagnosis, UI drift, i18n mistakes, unverified fixes, and poor handoff.

These skills are extracted from recent real-world mobile delivery work, then anonymized and generalized for public use. Many of them also apply to frontend app delivery, especially UI, i18n, verification, and handoff workflows, but the first version is intentionally mobile-first.

ShipGuard is not a security scanner, SAST tool, CLI, npm package, or PyPI package. This repository is a public skill library and workflow reference. The unscoped `shipguard` package name is already used by other projects on npm and PyPI, so this project does not publish or recommend package-manager installation commands for that name.

## Why This Exists

AI coding agents are fast, but speed is not enough for real app delivery.

Mobile app projects fail in predictable ways, and many frontend app projects share the same delivery risks:

- Scope is unclear before implementation starts.
- A small bug fix accidentally changes a high-risk flow.
- A UI tweak turns into a hidden refactor.
- Figma work ships without screenshot or device checks.
- i18n changes miss placeholders, line breaks, or long-text behavior.
- A fix is described as done before it is actually verified.
- The next engineer or agent cannot continue the work.

ShipGuard turns those delivery risks into explicit skills that an agent can follow before, during, and after code changes.

## Quick Start

New here? Start with the Core Pack.

Copy these skills into your agent's local skills directory:

- [startup-router](skills/core/startup-router/SKILL.md)
- [scope-declaration](skills/core/scope-declaration/SKILL.md)
- [risk-preflight](skills/delivery/risk-preflight/SKILL.md)
- [code-change-guardrails](skills/delivery/code-change-guardrails/SKILL.md)
- [scope-audit](skills/core/scope-audit/SKILL.md)
- [verification-loop](skills/delivery/verification-loop/SKILL.md)
- [judgement-log](skills/core/judgement-log/SKILL.md)
- [handoff](skills/core/handoff/SKILL.md)

Then ask your agent:

```text
Use ShipGuard startup-router to classify this task before changing code.
```

For setup details, see:

- [Quick Start](docs/quick-start.md)
- [Skill Index](docs/skill-index.md)
- [Use With Codex](docs/use-with-codex.md)

## Skills

Core Pack:

- [startup-router](skills/core/startup-router/SKILL.md)
- [scope-declaration](skills/core/scope-declaration/SKILL.md)
- [risk-preflight](skills/delivery/risk-preflight/SKILL.md)
- [code-change-guardrails](skills/delivery/code-change-guardrails/SKILL.md)
- [scope-audit](skills/core/scope-audit/SKILL.md)
- [verification-loop](skills/delivery/verification-loop/SKILL.md)
- [judgement-log](skills/core/judgement-log/SKILL.md)
- [handoff](skills/core/handoff/SKILL.md)

Other core skills:

- [local-plan-writer](skills/core/local-plan-writer/SKILL.md)

Delivery skills:

- [diagnose-loop](skills/delivery/diagnose-loop/SKILL.md)
- [architecture-zoom-out](skills/delivery/architecture-zoom-out/SKILL.md)

Specialized skills:

- [i18n-baseline-rollout](skills/specialized/i18n-baseline-rollout/SKILL.md)
- [figma-ui-delivery](skills/specialized/figma-ui-delivery/SKILL.md)

Pack manifests:

- [core](packs/core.json)
- [diagnosis](packs/diagnosis.json)
- [ui](packs/ui.json)
- [i18n](packs/i18n.json)
- [full](packs/full.json)

## How To Use

Copy only the skills you need into your agent's local skills directory, then adapt them to your project's rules, commands, risk areas, and documentation paths.

For most mobile app tasks, and frontend app tasks with similar delivery risks, start with the Core Pack:

1. `startup-router` to classify the task.
2. `scope-declaration` to write down what this round may touch before any file changes.
3. `risk-preflight` when the task touches a risky user flow.
4. `code-change-guardrails` before implementation.
5. `scope-audit` to reconcile the actual changes against the declared scope.
6. `verification-loop` before claiming the fix is done.
7. `judgement-log` when a person makes a decision the repository cannot record.
8. `handoff` when another agent or engineer may continue the work.

For project-specific adaptation, read [How to Adapt ShipGuard to Your Project](docs/how-to-adapt-to-your-project.md).

## Repository Structure

```text
skills/       Public agent skills
packs/        Skill pack manifests
templates/    Reusable output templates
docs/         Philosophy, adaptation, privacy, and release checks
examples/     Fully anonymized usage examples
```

## Privacy Rule

Do not publish project names, internal documents, private paths, logs, screenshots, analytics keys, customer data, product strategy, or real business flows in public skills. Keep project-specific facts in your private workspace.

Read [Privacy and Sanitization](docs/privacy-and-sanitization.md) before adapting private skills into public ones.

## Roadmap

Future packs may add deeper platform-specific skills for:

- iOS
- Flutter
- Android
- Web frontend

The first version intentionally keeps the scope narrow: mobile-first delivery skills with reusable workflows for adjacent frontend app work.

## License

MIT. See [LICENSE](LICENSE).

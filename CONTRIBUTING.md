# Contributing

ShipGuard accepts small, practical skills that help AI agents work more safely in real mobile-first app delivery. Frontend app workflows are welcome when they share the same delivery risks or are clearly marked as future platform-specific work.

## Contribution Rules

- Keep each skill focused on one job.
- Include clear "when to use" and "when not to use" sections.
- Include output requirements and forbidden actions.
- Avoid vague productivity claims.
- Do not include proprietary project details, internal paths, logs, screenshots, analytics keys, customer data, or product strategy.
- Prefer reusable delivery patterns over project-specific procedures.

## Skill Format

Use this structure:

```text
---
name: skill-name
description: One sentence explaining when the skill should be used.
---

# Skill Title

## Purpose
## When To Use
## When Not To Use
## Steps
## Output Requirements
## Forbidden Actions
```

See [Skill Writing Guide](docs/skill-writing-guide.md) for details.

## Before Opening A Pull Request

Run the checks in [Release Checklist](docs/release-checklist.md), especially the privacy scan. Public skills must not contain private project facts.

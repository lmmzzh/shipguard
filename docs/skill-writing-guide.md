# Skill Writing Guide

A ShipGuard skill should change how an agent behaves during a specific kind of task.

## Required Structure

```text
---
name: skill-name
description: Use when...
---

# Skill Title

## Purpose
## When To Use
## When Not To Use
## Steps
## Output Requirements
## Forbidden Actions
```

## Writing Rules

One skill, one job.

Do not combine routing, diagnosis, implementation, and verification into one skill. Split them.

Use concrete triggers.

Good:

```text
Use when the task touches billing, auth, permissions, feature flags, local storage, or checkout.
```

Weak:

```text
Use when the task is important.
```

Include when not to use.

This prevents skills from triggering on every task.

Make output requirements explicit.

If a skill should produce risks, non-goals, commands, evidence, or blockers, say so.

Include forbidden actions.

Forbidden actions are often what make a skill useful. They stop the agent from doing the harmful obvious thing.

## Privacy Rules

Do not include:

- Private project names
- Internal paths
- Logs
- Screenshots
- Analytics names
- Experiment keys
- Customer data
- Private business rules

## Quality Bar

A skill is ready when:

- A new user can tell when to use it.
- The output shape is clear.
- It has at least one useful forbidden action.
- It does not depend on a private project.
- It is short enough for an agent to follow.


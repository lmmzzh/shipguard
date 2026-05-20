# Philosophy

AI coding agents are fast, but speed is not enough for real app delivery.

ShipGuard is built around a simple idea: the risky parts of mobile-first app delivery should be made explicit before an agent changes code. Scope, risk, diagnosis, verification, and handoff are not paperwork. They are the controls that keep a fast agent from making a small task harder to review or harder to recover from. Some frontend app workflows share these risks, but the first version keeps the main focus on mobile delivery.

## Core Principles

Small skills are better than large playbooks.

A skill should do one job: route, preflight, diagnose, implement with guardrails, verify, or hand off. When a skill tries to do everything, it becomes hard to trigger correctly and easy to ignore.

Diagnose before changing unclear bugs.

If the root cause is not clear, the agent should build an evidence chain first. A fast incorrect fix creates more work than a slower diagnosis.

Protect high-risk flows.

Launch, auth, billing, permissions, storage, checkout, feature flags, and irreversible actions deserve explicit boundaries. The default should be to preserve existing behavior unless the user asked to change it.

Verify before claiming done.

Editing files is not the same as verifying behavior. ShipGuard skills require agents to state what they verified, what they did not verify, and what still needs manual review.

Keep private facts private.

Public skills should contain methods, not private project history. Project-specific paths, logs, screenshots, business rules, and customer data belong in private adaptations.

## What Makes A Good Skill

A good skill is:

- Narrow enough to trigger reliably
- Specific enough to change behavior
- Reusable across projects
- Clear about when not to use it
- Honest about evidence and uncertainty

ShipGuard is not meant to replace project judgment. It gives agents a better default way to ask the right questions before acting.

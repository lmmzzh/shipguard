# Example: Anonymized UI Delivery Plan

This example shows how a Figma-driven UI task can be planned without copying private design details.

## User Request

Implement three related onboarding screens from a design file. They share the same layout, but each screen has a different illustration, title, body copy, and primary action state.

## 1. Route The Task

Skill: `startup-router`

```text
Goal:
Implement a family of onboarding screens from design.

Task type:
Figma UI delivery.

Risk level:
Medium. The work touches first-run user experience and responsive layout.

Recommended next skill:
figma-ui-delivery
```

## 2. Plan Screen Family Delivery

Skill: `figma-ui-delivery`

```text
Screen family:
Onboarding intro screens.

Shared structure:
- Full-screen container
- Top visual region
- Title and body copy
- Page indicator
- Primary action

Shared components:
- Onboarding page view
- Page indicator
- Primary action button

Differences:
- Illustration asset
- Title and body copy
- Button enabled state

Phase 1 scope:
Build shared structure, paging behavior, and state model.

Phase 2 scope:
Calibrate spacing, typography, asset size, safe area, and page indicator alignment from screenshots.

Responsive risks:
Small screens may compress body copy and button spacing.

Screenshot verification plan:
Capture small phone, large phone, and at least one tablet or wide viewport if supported.
```

## 3. Write A Local Plan

Skill: `local-plan-writer`

```text
File path:
docs/plans/2026-05-18-onboarding-ui-delivery.md

Purpose:
Keep structure and calibration phases separate.

Scope:
Three onboarding screens and their shared components.

Non-goals:
Do not change navigation rules, analytics, or eligibility logic.
```

## 4. Implement With Guardrails

Skill: `code-change-guardrails`

```text
Confirmed scope:
Onboarding UI components and screen composition.

Do not touch:
First-run routing, account state, analytics, or remote configuration.

Change type:
UI structure and visual implementation.

Verification needed:
Build, screenshot check, small-screen text check.
```

## 5. Verify UI Delivery

Skill: `verification-loop`

```text
Commands run:
npm run build

Manual checks:
- Small viewport screenshot
- Large viewport screenshot
- Long title and body copy check

Verified:
Shared layout works across three screens and primary action stays visible.

Not verified:
Localized long-text variants.

Must-regress paths:
- First screen entry
- Page navigation
- Back navigation
- Primary action on final screen
```


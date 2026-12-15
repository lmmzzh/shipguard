---
name: figma-ui-delivery
description: "Group mockups, Figma designs or screenshots into page families and state matrices. Implement UI only when authorized."
---

# Figma UI Delivery

## Purpose

Planning stops at a state matrix and acceptance criteria unless the user also requests implementation.

Plan UI implementation in two stages: first structure and components, then visual calibration.

This skill helps agents avoid implementing screens one by one with duplicated layout and inconsistent details.

## When To Use

- The user provides Figma designs, screenshots, redlines, or screen groups.
- Several screens share structure or components.
- UI work involves responsive layout, safe areas, long text, or multiple states.
- The task needs a first pass and a later screenshot calibration pass.

## When Not To Use

- The task is a single confirmed spacing, color, or icon fix.
- The design is already implemented and only a small bug remains.
- The user explicitly asks for a minimal one-line UI patch.

## Steps

1. Identify the screen family.
2. Identify shared structure.
3. Identify shared components.
4. Identify screen-specific differences.
5. Define phase 1: structure, component boundaries, states, and assets.
6. Define phase 2: spacing, typography, color, radius, alignment, and screenshot calibration.
7. Identify device or viewport coverage.
8. Identify text overflow and localization risk.
9. List screenshots or recordings needed for final verification.

## Output Requirements

Return:

- Screen family
- Shared structure
- Shared components
- Differences
- Phase 1 scope
- Phase 2 scope
- Asset needs
- Responsive risks
- Screenshot verification plan

## Forbidden Actions

- Do not implement each screen in isolation when a shared structure is visible.
- Do not mix structural refactoring and pixel calibration without a plan.
- Do not treat a Figma match as verified without checking real device or browser output.
- Do not change product behavior to make the UI easier.
- Do not ignore long text, dynamic type, safe area, or viewport behavior.

---
name: verification-loop
description: "Plan or perform a dedicated verification pass on implemented behavior, fixes and integrations. A trivial local edit needs only its focused check. Skip summaries of existing results."
---

# Verification Loop

## Purpose

Prove what the change actually verified and clearly mark what remains unverified.

This skill prevents "code changed" from being reported as "feature verified."

## When To Use

- Source code, tests, configuration, assets, or localization files changed.
- A bug fix, UI change, state change, performance fix, or flow change is complete.
- The change touches a high-risk flow.
- The user asks whether the work is ready, verified, or safe to submit.
- A commit or PR summary is being prepared.

## When Not To Use

- No files changed and no verification claim is needed.
- The task was only a conceptual explanation.
- The user explicitly asked only for a draft plan.

## Verification Layers

- Build or static checks: project build, type check, lint, analyzer, tests.
- Behavior checks: entry paths, state transitions, retries, errors, edge cases.
- UI checks: device size, viewport, safe area, text overflow, screenshot comparison.
- Data checks: storage, network request, SDK return, server state, third-party platform state.
- Regression checks: known-good flows that must remain unchanged.

## Example Commands

Use the repository's actual commands. Common examples:

```sh
xcodebuild -workspace App.xcworkspace -scheme App -configuration Debug build
flutter analyze
flutter test
npm test
npm run build
playwright test
```

## Steps

1. List changed areas.
2. Decide what needs to be proven.
3. Run available checks or explain why they were not run.
4. Record manual checks.
5. Record device, simulator, browser, or viewport coverage.
6. Check for temporary debug leftovers.
7. Separate verified from unverified.
8. List must-regress paths.

## Output Requirements

Return:

- Verification target
- Commands run
- Manual checks
- Environment coverage
- Verified
- Not verified
- Evidence boundary
- Must-regress paths
- Release blockers

## Forbidden Actions

- Do not say "verified" when only the code was edited.
- Do not treat client-side success as server-side or platform-side success.
- Do not omit unverified states.
- Do not ignore small-screen, long-text, or device/browser differences for UI work.
- Do not leave temporary debug behavior in place.

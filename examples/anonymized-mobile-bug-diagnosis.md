# Example: Anonymized Mobile Bug Diagnosis

This example shows how several ShipGuard skills can work together. It is fictional and contains no private project details.

## User Report

After a user opens a detail screen, returns to the list, and opens another item, the second detail screen sometimes shows stale data from the first item.

The issue appears on a real device more often than in the simulator.

## 1. Route The Task

Skill: `startup-router`

```text
Goal:
Find why the detail screen sometimes shows stale data after returning from a previous item.

Task type:
Diagnosis before implementation.

Risk level:
Medium. The issue touches navigation, cached state, and user-visible data.

Recommended next skill:
diagnose-loop

Implementation can start:
No. The root cause is not proven yet.
```

## 2. Diagnose Before Changing Code

Skill: `diagnose-loop`

```text
Symptom:
The second detail screen occasionally renders data from the first opened item.

Reproduction path:
1. Open list.
2. Open item A.
3. Return to list.
4. Open item B.
5. Observe detail title and summary.

Affected scope:
List screen, detail navigation, detail state owner, cache lookup.

Evidence:
- The route parameter for item B is correct.
- The detail component receives item B's ID.
- The cached detail object still contains item A until the async load resolves.
- The UI renders cached detail before checking whether it matches the current ID.

Ruled-out causes:
- The list item tap target is not sending the wrong ID.
- The router is not reusing the previous route parameter.

Root-cause judgment:
The detail screen renders cached data without verifying that the cached object belongs to the current item ID.

Minimal fix direction:
Gate cached detail rendering by matching the current ID. Show loading or a neutral state until the matching data is available.

Required verification:
Repeat item A -> list -> item B flow, including slow network simulation.
```

## 3. Implement With Guardrails

Skill: `code-change-guardrails`

```text
Confirmed scope:
Detail screen state selection and loading state.

Do not touch:
List item rendering, router setup, API client, unrelated cache behavior.

Temporary code:
No mock or bypass needed.

Verification needed:
Unit or component test for stale cache behavior, plus manual device check.
```

## 4. Verify Honestly

Skill: `verification-loop`

```text
Commands run:
npm test
npm run build

Manual checks:
Real device check with item A -> list -> item B.
Slow network check.

Verified:
The detail screen no longer displays stale item A data while item B is loading.

Not verified:
Long-session cache behavior after app restart.

Evidence boundary:
Client-side behavior verified. No server-side behavior changed.

Must-regress paths:
- Open item directly from list.
- Return and open another item.
- Refresh while detail screen is visible.
```

## 5. Handoff

Skill: `handoff`

```text
Changed:
Detail state selection now checks current item ID before rendering cached data.

Not changed:
Routing, API client, list screen, persistent cache format.

Verified:
npm test, npm run build, manual device flow.

Not verified:
App restart cache recovery.

Next entry point:
Add restart coverage if stale data is reported again.
```


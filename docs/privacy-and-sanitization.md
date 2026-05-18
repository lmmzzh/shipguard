# Privacy And Sanitization

Public skills must contain reusable methods, not private project facts.

Before publishing or contributing content to ShipGuard, check that the text cannot expose a company, product, customer, internal roadmap, or private repository.

## Never Publish

- Company names
- Product names that are not already intended for public release
- Internal project paths
- Private repository URLs
- Internal documentation paths
- Logs
- Screenshots
- Recordings
- Figma links or node IDs
- Analytics event names or keys
- Remote config keys
- Experiment keys
- Customer data
- Credentials, tokens, secrets, or API keys
- Payment, review, or growth strategy
- Exact business rules from a private app

## Rewrite Project Facts Into Methods

Instead of:

```text
When the private measurement result returns to the project dashboard, write into the app-specific history store.
```

Use:

```text
When a high-risk result flow returns to the main surface, keep persistence and presentation behind a project-owned boundary.
```

Instead of:

```text
Read docs/current/internal-product-plan.md before changing this flow.
```

Use:

```text
Read the current project plan or handoff note before changing this flow.
```

## Pre-release Search Checklist

Run a repository-wide search for:

```sh
rg -n "company-name|product-name|absolute-private-path|internal-doc-path|secret|token|analytics-key|experiment-key" .
```

Adapt the terms to your own private project. The search list should include real names from your workspace before publishing.

## Public Examples

Examples should be realistic, but anonymized. Replace:

- Real paths with generic paths
- Real class names with generic names
- Real screenshots with text descriptions
- Real product flows with generic app flows
- Real keys with placeholder names

If a detail is needed to understand the example but would reveal private context, rewrite the example.

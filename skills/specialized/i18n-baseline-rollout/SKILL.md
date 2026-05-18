---
name: i18n-baseline-rollout
description: Use before changing localization files, translation keys, source copy, placeholders, long text, or multi-locale rollout.
---

# I18n Baseline Rollout

## Purpose

Stabilize source text and key behavior before updating multiple locales.

This skill reduces localization regressions caused by missing keys, mismatched placeholders, escaped newlines, punctuation drift, or text length surprises.

## When To Use

- A task changes user-visible text across locales.
- Translation keys are missing, duplicated, renamed, or inconsistent.
- Source text, placeholders, dynamic templates, plurals, or line breaks are changing.
- UI has long-text or text-overflow risk.
- The project uses files such as `.strings`, ARB, JSON, YAML, XML string resources, or translation tables.

## When Not To Use

- The task changes one confirmed string in one locale only.
- Copy is not user-visible.
- The user explicitly asks not to touch localization.

## Steps

1. Identify the source locale.
2. Identify target locales.
3. Identify the exact key or message range.
4. Lock the source baseline first.
5. Check placeholders and dynamic values.
6. Check line breaks, escaping, punctuation, and plural rules.
7. Check likely UI length risk.
8. Roll out target locales in a controlled order.
9. Mark any locale that still uses fallback text.

## Output Requirements

Return:

- Source locale
- Target locales
- Key range
- Source baseline
- Placeholder checks
- Formatting checks
- Length risks
- Rollout order
- Unverified locales

## Forbidden Actions

- Do not bulk-translate before the source baseline is stable.
- Do not change product meaning to fit text length.
- Do not silently add alias keys as a workaround.
- Do not ignore placeholders, escaped newlines, or plural behavior.
- Do not clean unrelated historic translation debt without approval.

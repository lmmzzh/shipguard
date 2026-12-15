---
name: judgement-log
description: Use when a person makes a decision the repository cannot record by itself, such as review comments, a rejected approach, or a manual verification result.
---

# Judgement Log

## Purpose

Keep the decisions that disappear when a session ends.

Version control records what changed. It does not record why an approach was rejected, what the reviewer asked to change, or which acceptance item a person confirmed on a device. Those are exactly the facts needed months later.

## When To Use

- A reviewer asked for changes, rejected an approach, or chose between alternatives.
- An approach was tried and abandoned.
- A person confirmed or refused an acceptance item, on a device or in the real app.
- A new result changes a previously recorded judgement.

## When Not To Use

- The fact is already derivable from the repository: file changes, commit messages, build output.
- The decision has no effect on future work.
- The user has not made the decision yet. Do not log an intention as a decision.

## Steps

1. Identify which kind of judgement it is: review note, abandoned approach, or verification result.
2. Write it in one or two sentences, in the person's own words where possible.
3. For an abandoned approach, always record the reason. An abandoned approach without a reason will be tried again.
4. For a verification result, name the exact acceptance item and the evidence: device, build, or manual step.
5. Mark anything still unconfirmed as unconfirmed. Do not upgrade it later without new evidence.
6. Give the entry an ID and date. Reference the earlier ID when correcting a decision. Append only to an authorized record. Otherwise return the entry in chat.

## Output Requirements

Return:

- Kind of judgement
- The statement, in one or two sentences
- Reason, for an abandoned approach
- Evidence, for a verification result
- What remains unconfirmed

## Forbidden Actions

- Do not record a decision the user has not made.
- Do not mark an item verified because the code was written or the build passed.
- Do not rewrite or delete earlier entries. Corrections are new entries.
- Do not copy private project facts, logs, screenshots, or customer data into a public log.

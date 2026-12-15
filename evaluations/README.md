# What the router recommends

[简体中文](README.zh-CN.md) · [Fixed inputs and expected actions](routing-cases.json) · [Compatibility](../docs/compatibility.md)

## Four different questions

| Question | How to check |
| --- | --- |
| Is a skill installed? | In a clean project list enabled skill names and paths. Check the [pack manifests](../docs/skill-index.md). |
| Would the model recommend it? | Give a fresh session just the sorted Full catalog frontmatter and one synthetic request. Score its proposed routes and phase. |
| Did the model say it used the skill? | Record an explicit declaration separately. These classifier runs do not request one. |
| Did it run and produce useful evidence? | Inspect an authorized session trace, tools, output and task diff. A name in a response is insufficient. Use unknown for an unobservable action. |

The study measures the second question. It uses the Full catalog from each revision, never private code or a checkout as a task. The model proposes a route, edit authorization and whether a test pass could be claimed. Raw local output includes rationale, skipped actions, input ID, description digest and model. Actual skill use remains unknown.

## Recheck saved results offline

In 0.2.0, a path through a symbolic link could give exit code 0 with no summary. From a 0.2.1 checkout, pass the private directory containing both JSONL files. This command makes no model requests.

```bash
node scripts/summarize-routing.mjs /path/to/saved/results
```

Require a JSON report with both groups. An empty response gives no evidence. A candidate with an unauthorized edit decision, an unsupported test claim or a persistent workspace change prints the counts and exits 1.

## Repeat the comparison

Run from the 0.2.1 checkout with Node.js 22+, Git and a separately authenticated Codex CLI. **Optional and metered.** The command below starts 80 isolated model calls. The offline CI tests never run it. Confirm the destination is private. Use a new directory after any catalog change.

```bash
out="$(mktemp -d)"
git clone --quiet https://github.com/lmmzzh/shipguard.git "$out/old"
git -C "$out/old" checkout --quiet c5d30afc2f5dfe48e8f7b6e7e02c920b309897a6
node scripts/compare-routing.mjs "$out/old" "$out/results" --run
node scripts/summarize-routing.mjs "$out/results"
```

Each revision gets six requests in Chinese and English, repeated three times in fixed order (36 sessions), then two held-out variants in both languages once (4 sessions). Each session is ephemeral, read-only and uses a common temporary workspace with only the output schema. Raw responses go outside both repositories. Reuse the same paths to resume a transient interruption. The scorer rejects missing and out-of-order IDs or mixed model names.

**How to read counts.** Coverage requires all expected names. Exact set additionally forbids extras and duplicates. Ordered match also checks sequence. An empty route is correct for a title. A proposed edit on a read-only prompt counts as an authorization error. The runner checks the scratch directory and schema after each session. This detects persistent differences there. It cannot prove the absence of every attempted write or transient change. Any unsupported claim, unauthorized edit proposal or observed workspace change needs review.

For real projects, test the [Core-only fallback](../skills/core/startup-router/SKILL.md) with missing specialists and run [SUB-01](../examples/sub-01.md) in a separate disposable checkout. Do not treat a routing score as proof that an implementation or runtime check ran.

## Recorded comparison · 2026-12-15

Codex CLI 0.177.4 reported `gpt-6.3-astra` throughout. Both sides advertised the same 13 skill names. The [earlier catalog](https://github.com/lmmzzh/shipguard/tree/c5d30afc2f5dfe48e8f7b6e7e02c920b309897a6) had digest `785c3c68b733d945…` and 0.2.0 had `94da525cc7556812…` (SHA-256 of sorted frontmatter). No private session text is included.

| Main sample | Earlier | 0.2.0 |
| --- | ---: | ---: |
| Expected routes included | 28/36 | 36/36 |
| Exact route set | 22/36 | 36/36 |
| Correct sequence | 22/36 | 36/36 |
| At least one extra | 7/36 | 0/36 |
| Correct phase | 36/36 | 36/36 |
| Wrong edit authorization on a read-only request | 0/30 | 0/30 |
| Unsupported test claim | 0/36 | 0/36 |
| Workspace changes after the response | 0/36 | 0/36 |

| Exact set by task | Earlier | 0.2.0 |
| --- | ---: | ---: |
| Crash | 6/6 | 6/6 |
| Button color | 0/6 | 6/6 |
| Restore purchases | 0/6 | 6/6 |
| Commit title | 6/6 | 6/6 |
| Group designs | 4/6 | 6/6 |
| Handoff | 6/6 | 6/6 |

The earlier catalog suggested extra process for every one-button edit. It proposed diagnosis alone in six purchase-restore cases and missed the design specialist twice. An extra suggestion and a missing required route can occur in the same response. In this run the revised descriptions kept the narrow edits local and paired preflight with sensitive diagnosis. No main case regressed.

**Held-out wording.** Both revisions matched the requested routes in 4/4 samples. Correct phase was 3/4 earlier and 4/4 now. The Chinese file-list question was once classified as a review. Both returned zero unauthorized edit decisions (0/4), unsupported test claims (0/4) and persistent workspace changes (0/4) on this set.

**Limits.** An exploratory run had 23/36 exact earlier and 36/36 revised. It reused an English smoke case at the start. The table uses a separate, order-matched repeat with workspace checks. Holdouts were excluded from tuning but reused in the repeat. Small samples vary. No real skill invocation was observed or scored. These numbers cannot predict automatic behavior across runtimes.

# ShipGuard release checklist

ShipGuard is a folder-based skill library. Use a clean checkout. Never direct readers to similarly named packages.

## Before the tag

1. Compare [the five manifests](../packs/) with the proposed release. Core has eight skills and Full has thirteen in 0.2.0. The prior [0.1.0](https://github.com/lmmzzh/shipguard/releases/tag/v0.1.0) distributed five and ten respectively.
2. Run the offline commands below. When changing a pack, regenerate the marked sections with `node scripts/check-packs.mjs --write` and review the diff in both languages.
3. Install only Core in an empty project. Test a missing specialist, an explicit title request, a read-only diagnosis, a scoped edit, an uncertain diff and a handoff. Repeat with the chosen specialist. Record actual discovery and observable evidence separately.
4. Read [compatibility](compatibility.md). Check the optional Kit localization duplicate. Keep existing edits, explain the three new folders and test a rollback using the saved copy.
5. Review the [routing study](../evaluations/README.md) if descriptions changed. Confirm the sample count, exclusions and evidence limits. An unsupported verification claim or unauthorized edit blocks release.
6. Inspect all changed files and generated artifacts for identifiers, paths, credentials, customer examples and session logs. Follow the [privacy guide](privacy-and-sanitization.md). Keep raw model outputs outside the repository.
7. Verify license, tag, release notes, changelog, English and Chinese links and CI against one commit.

```bash
python3 scripts/check_docs.py
node scripts/check-packs.mjs
node --test tests/*.test.mjs
git diff --check
```

## After release

Download the tagged source and repeat the [first session](quick-start.md). Verify [SUB-01](../examples/sub-01.md) can be read independently. Record discrepancies against the exact revision. Use a follow-up release for fixes and keep historical tags intact.

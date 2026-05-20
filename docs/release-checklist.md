# Release Checklist

Use this checklist before publishing a new ShipGuard version or making a major README update.

## Scope

- The release has a clear purpose.
- New skills are listed in README.
- Removed or renamed skills are reflected in docs.
- Examples still match current skill names.

## Privacy

- No private project names.
- No internal paths.
- No logs, screenshots, recordings, or Figma node IDs.
- No analytics keys, remote configuration keys, experiment keys, or secrets.
- No customer data.
- No private business rules.

Suggested scan:

```sh
rg -n "company-name|product-name|private-module-name|internal-doc-path|absolute-private-path|customer-data|secret|token|analytics-key|experiment-key" .
rg -n "Wellface|FaceScan|Subscription|Remote Config|A/B|\\.trae|docs/memory|week[0-9]+|/Users/" .
rg -n "npm install shipguard|npx shipguard|pip install shipguard" .
find . -name ".DS_Store" -o -name "*.log"
```

Replace the project terms with your own private terms before publishing.

Package-manager commands for the unscoped `shipguard` name may appear only as negative examples, such as "Do not run `npm install shipguard`." They must not appear in Quick Start, install instructions, or recommended commands.

## Naming

- README clearly says ShipGuard is a skill library.
- README does not describe ShipGuard as a scanner, CLI, npm package, or PyPI package.
- README does not recommend package install commands for the unscoped `shipguard` name.
- README explains that ShipGuard is extracted from real mobile delivery work, then anonymized and generalized for public use.

## Links

- README skill links work.
- Docs links work.
- Example links work.
- License link works.

## Skill Format

- Each skill has frontmatter.
- Each skill has purpose, when to use, when not to use, steps, output requirements, and forbidden actions.
- Each skill can be understood without private context.

## Final Check

- `git status` shows only intended files.
- The first screen of README explains the project clearly.
- The repository has a license.
- No generated junk files are included.

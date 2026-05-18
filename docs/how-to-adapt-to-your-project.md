# How To Adapt ShipGuard To Your Project

ShipGuard is designed to be copied and adapted. Do not use the public skills unchanged if your project has specific build commands, risk areas, documentation rules, or review standards.

## 1. Identify Risk Areas

List the flows where accidental changes are expensive:

- Launch
- Auth
- Onboarding
- Permissions
- Billing or checkout
- Data capture
- Local storage
- Cache migration
- Feature flags
- Remote configuration
- User-generated content
- Form submission

Add these to your private version of `risk-preflight`.

## 2. Replace Verification Commands

Update `verification-loop` with the commands your repository actually uses.

Examples:

```sh
xcodebuild -workspace App.xcworkspace -scheme App -configuration Debug build
flutter analyze
flutter test
npm test
npm run build
playwright test
```

Only keep commands that are real for your project.

## 3. Replace Documentation Paths

Update `local-plan-writer` with your private docs layout.

Examples:

- `docs/plans/`
- `docs/diagnostics/`
- `docs/handoffs/`
- `docs/decisions/`

If your project does not commit local planning docs, say that clearly in your private adaptation.

## 4. Match Project Language And Comment Style

Some teams prefer English comments. Some prefer another language. Some avoid comments unless the logic is non-obvious.

Update `code-change-guardrails` to match your review standard.

## 5. Remove Skills You Do Not Need

If your project does not use Figma, remove or ignore `figma-ui-delivery`.

If your project is single-locale, remove or ignore `i18n-baseline-rollout`.

Do not keep unused skills just to make the setup look complete.

## 6. Add Project-Specific Private Rules

Private project rules belong in your private workspace, not in this public repository.

Good private rules include:

- Which flows are high risk
- Which commands verify builds
- Which files should not be touched without approval
- Which docs must be read first
- Which release checks are required

## 7. Keep Adaptations Small

Do not turn one public skill into a long project handbook. Add only the details that change agent behavior.


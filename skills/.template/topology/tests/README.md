# Tests

Use this directory for repeatable scenarios, fixtures or automated checks.
Keep acceptance criteria in `SKILL.md` so they remain available during use.

For each case, identify the rule or behaviour, starting conditions, input,
expected outcome and observable failure. Include a case outside scope and a
case that exercises an exception. Use `fixtures/` for test-only inputs.
Document the command or manual steps needed to reproduce each check.

Reference a test from `SKILL.md` only when applying the skill requires that
check. For example, “After changing the conversion rules, run the cases in
`tests/round-trip.md` before accepting the output.” Keep author-only tests
out of routine execution.

Omit this directory when the entry point's checks suffice and there are no
separate evaluation cases to maintain.

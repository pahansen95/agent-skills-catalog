# Failure classification

**Use when** selecting the next discriminating check after an unexpected outcome.

## Scope

Find the earliest demonstrated mismatch. Avoid premature product or infrastructure diagnoses.

## Concepts

A blocker prevents a valid test. A symptom is observed behavior. A cause requires evidence connecting the mechanism to the symptom.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Module fails before connect | Check Deno config, lock, permissions and pinned dependency. | Do not attribute import errors to browser health. |
| Listener unreachable | Check selected transport, active job and expected path. | Compare with another authorized transport only if useful. |
| Handshake or launch fails | Check version, queue pressure, engine and reported executable. | A working `/json` cannot prove a page opens. |
| Wrong record or strict locator error | Compare fixture identity, matches and current page. | Correct the harness without hiding ambiguous UI. |
| Blocked interaction | Inspect overlay, enabled state, focus and hydration. | Determine whether a user encounters the same barrier. |
| Unexpected product state | Repeat safely with a fresh control and one changed factor. | Keep uncertainty if inputs or conditions differ. |

## Constraints

Do not force interaction, discard failures, change shared infrastructure or replay uncertain transactions.

## Examples

A browser smoke pass and an application 503 narrow the problem to the target path; neither identifies the failing backend component.

## Sources

Playwright v1.62.1: [actionability](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/actionability.md), [class-page](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/api/class-page.md). Local triage follows the server project’s `tools/health.ts` and `src/config.ts`.

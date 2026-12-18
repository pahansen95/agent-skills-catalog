# Evidence and verdicts

**Use when** choosing the minimum evidence for a claim.

## Scope

Report each case at its tested scope. Keep observations distinct from causes and recommendations.

## Concepts

Pass requires the expected outcome. Fail requires a valid contradiction. Blocked means a missing prerequisite. Inconclusive means insufficient or conflicting observations. Not run means no attempt.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Action or response | Check receipt, identity and user-visible result. | HTTP errors are responses, not necessarily transport failures. |
| DOM or accessible snapshot | Use it for exposed structure and state. | Inspect pixels and actual input separately. |
| Screenshot | Record viewport, scale and state. | Do not infer interactivity or user preference. |
| Trace or console log | Locate the step and correlate with the symptom. | Core tracing does not capture assertions or prove cause. |
| Intermittency | Keep original and subsequent observations. | A successful retry does not erase the failure. |

## Constraints

Traces can contain network bodies, private screenshots and DOM snapshots. Prefer minimal sanitized observations. Do not capture or share private flows when safe handling cannot be established.

## Examples

An error banner followed by a saved record is an inconsistent outcome. Investigate before resubmitting.

## Sources

Playwright v1.62.1: [class-tracing](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/api/class-tracing.md), [auth](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/auth.md), [class-page](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/api/class-page.md).

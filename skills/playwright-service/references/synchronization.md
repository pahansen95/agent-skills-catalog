# Synchronization and deadlines

**Use when** deciding when to act or sample a result.

## Scope

Use for asynchronous UI and event ordering. A timeout bounds a check; it does not define acceptable product performance.

## Concepts

Readiness permits the next action. Completion establishes the promised effect. An immediate sample such as `isVisible()` is not a retrying assertion.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Hydrating page | Wait for a task-specific ready signal and verify the first action takes effect. | A load event alone does not prove handlers were attached. |
| Navigation | Use `waitForURL` for the intended route and check page identity. | A successful navigation can still return HTTP 404 or 503. |
| Transient event | Arm `waitForEvent` or a narrow `waitForResponse` before triggering. | Correlate the event with this operation and verify the visible outcome. |
| Changing result | Wait for the expected text or state with a bounded locator, then compare values. | Exclude stale results with a record ID or transition. |
| Test runner | Use retrying `expect` only when the harness supplies it. | Core-only scripts use locator waits and explicit assertions. |

## Constraints

Avoid fixed sleeps and network silence as completion signals. Set operation timeouts and an outer process deadline. A connection timeout cannot bound a stalled `newPage` or cleanup.

## Examples

When Saved already appears, wait for the new record or changed value, not the old status.

## Sources

Playwright v1.62.1: [navigations](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/navigations.md), [network](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/network.md), [test-assertions-js](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/test-assertions-js.md), [class-locator](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/api/class-locator.md).

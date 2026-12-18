# Interaction model

**Use when** choosing a control or gesture, not deciding whether a write is authorized.

## Scope

Test through the visible interface. Use inspection to diagnose, not to fabricate a result.

## Concepts

A locator resolves at action time. An accessible name identifies a control to assistive software; it need not match every visible string.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Form field | Use `getByLabel`, `fill`, `check` or `selectOption`. | Read back formatting, validation and submit eligibility. |
| Repeated controls | Scope `getByRole` with an exact name to the correct record or region. | One intended match; do not guess with `first()` or `nth()`. |
| No usable name | Use an agreed test ID if necessary. | Report missing semantics separately from successful activation. |
| Frame or popup | Use `frameLocator` or arm a popup listener before clicking. | Confirm the new page’s origin and context. |
| Canvas or drag | Prefer semantic handles; otherwise measure current bounds and zoom. | Verify geometry or the resulting relationship, not just movement. |
| Dialog | Install a handler before the trigger and resolve it promptly. | Accept only anticipated, authorized prompts. Dismiss unexpected prompts safely. |

## Constraints

Pointer actions check stability, visibility and hit targets. Inspect overlays and disabled state rather than using forced clicks. Use actual keys for keyboard claims.

## Examples

Two Export buttons require a record identifier. An exact button name alone cannot distinguish invoices.

## Sources

Playwright v1.62.1: [locators](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/locators.md), [actionability](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/actionability.md), [input](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/input.md), [pages](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/pages.md).

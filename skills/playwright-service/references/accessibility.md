# Keyboard and accessibility

**Use when** interpreting focus, semantics and non-pointer access.

## Scope

Identify specific barriers. A sample or automated scan is not an accessibility certification.

## Concepts

Focus receives input. Selection identifies a chosen item. A composite may expose its active item via `aria-activedescendant` while the container retains focus.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Keyboard path | Use Tab and Shift+Tab between components and widget-specific keys inside. | Verify visible focus, logical order and activation. |
| Dialog | Check entry, containment, allowed dismissal and restoration. | Focus should not disappear behind an overlay. |
| Frame or shadow tree | Inspect the relevant focus owner and inner target. | An outer `activeElement` may only identify the host. |
| Dynamic error | Compare visible message, accessible name, role, state and association. | Do not claim an announcement was heard without assistive output. |
| Visual cue | Check non-color alternatives, zoom, motion and measured contrast. | Identify the applicable criterion and exceptions before claiming a violation. |

## Constraints

Compare platform behavior with a native control. Never jump past the tested path by programmatically setting focus. Record actual input and settings.

## Examples

On local macOS WebKit, Tab skipped a native Save button; Option+Tab (`Alt+Tab`) reached it. Report both results. An alternate key cannot satisfy a Tab-only requirement.

## Sources

Playwright v1.62.1: [accessibility-testing-js](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/accessibility-testing-js.md), [aria-snapshots](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/aria-snapshots.md). [W3C keyboard conventions](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), [MDN focus semantics](https://developer.mozilla.org/en-US/docs/Web/API/Document/activeElement).

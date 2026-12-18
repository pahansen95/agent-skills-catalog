# Browser ownership and state

**Use when** choosing what to share, isolate or close.

## Scope

Applies to browser resources, not rollback of application data.

## Concepts

A connection owns a remote object tree. A context is an independent browser profile. Pages in one context can share origin storage; tab session storage can differ.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Independent cases | Use fresh contexts on one owned connection. | Check the second starts without the first case’s state. |
| History or reload | Keep the page and context. | Verify the intended state after back, forward or reload. |
| Replication | Use distinct contexts and authorized actors. | Check that the second sees a server-mediated change, not shared local storage. |
| Existing user tab | Use the specified host interface. | Confirm identity before action; never close borrowed resources. |
| Emulated device | Configure viewport, scale, touch, locale and media as needed. | Record actual settings and identify simulation. |

## Constraints

Finish traces, video and downloads before discarding their owners. Close owned contexts before the connection. Never export a borrowed profile to reproduce state.

## Examples

A new tab showing a draft is not proof that another device can recover it.

## Sources

Playwright v1.62.1: [browser-contexts](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/browser-contexts.md), [pages](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/pages.md), [emulation](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/emulation.md), [class-browser](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/api/class-browser.md).

# Test design and controls

**Use when** selecting variants that can reveal materially different failures.

## Scope

Cover every requested case. Add the smallest contrasts that answer the remaining risks.

## Concepts

An oracle supplies the expected result independently of the observed UI. A control preserves conditions against which a changed case is interpreted.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Incorrect content | Use independently known records, units, counts and ordering. | Would an incorrect or missing row fail? |
| Incomplete journey | Compare first use, empty, loading, populated and boundary states. | Check next action and feedback in each selected state. |
| Data loss | Exercise invalid input, recovery, cancellation, reload and history as relevant. | Check preserved drafts, cleared errors and duplicate writes. |
| Compatibility | Hold build, data and viewport fixed across engines. | Record browser version and any unavoidable differences. |
| Latency | Define start event, usable end state and budget before measurement. | Repeat under comparable cache and load conditions; report samples. |

## Constraints

A routed response tests UI behavior under that input, not the live backend. Use separate server records for independent writes. Do not manufacture production failures.

## Examples

Change locale while holding build and data fixed to distinguish a locale-specific truncation from a general regression.

## Sources

Playwright v1.62.1: [best-practices-js](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/best-practices-js.md), [browser-contexts](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/browser-contexts.md), [network](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/network.md).

# Visual evaluation

**Use when** interpreting an image, geometry measurement or baseline difference.

## Scope

Evaluate the rendered task under named conditions, not a DOM representation alone.

## Concepts

A viewport capture shows what fits at once. A full-page capture provides continuity but can obscure the effect of sticky elements.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Hierarchy and readability | Inspect primary action, reading order, alignment, spacing, typography and feedback. | Can the user see which action applies and distinguish its states? |
| Responsive layout | Check narrow widths and both sides of relevant breakpoints with long content. | Compare scroll and client widths, then locate clipping or obstruction. |
| Theme or scale | Compare light/dark, scale, media preferences and focus states where relevant. | Check visible cues and actual foreground/background pairs. |
| Diagram | Inspect rendered labels, overlap, selection and zoom. | Verify edges, legend and controls at working scale. |
| Pixel difference | Match OS, browser build, fonts, scale, theme, data and animation state. | Inspect the changed region and its task impact. |

## Constraints

Do not silently update a baseline or mask the area under test. A 320 CSS pixel viewport is useful for ordinary vertical reflow. Two-dimensional content may need internal scrolling.

## Examples

A map can legitimately pan. A toolbar pushed offscreen without a reachable scroll path is a separate problem.

## Sources

Playwright v1.62.1: [test-snapshots-js](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/test-snapshots-js.md), [screenshots](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/screenshots.md). [WCAG 2.2 reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

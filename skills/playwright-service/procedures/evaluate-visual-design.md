# Evaluate visual design

**Use when** a rendered layout, responsive change, visual regression or design review is requested.

**Result** — Inspected captures and a scoped assessment of visual impact.

## Inputs and boundaries

Identify the design or approved baseline, content state, viewport, scale, engine, theme and task. A reference-free review cannot establish a regression.

## Steps

### 1. Stabilize the comparison

Wait for the relevant data, fonts and images. Match the [rendering conditions](../references/visual-evaluation.md).
Record any motion control, mask or tolerance and why it does not hide the issue.

### 2. Inspect the actual pixels

Capture the viewport at the point of use and the full page if useful. Open
the images at intended scale. Check hierarchy, labels, spacing, typography,
contrast and feedback. Inspect errors, menus and focus states as relevant.

### 3. Verify suspected defects

Compare narrow and wide layouts, including either side of relevant breakpoints.
Measure suspected overlap, scroll bounds and clipping. Try reaching the
obstructed action. For pixel regression repeat stable captures against the
approved baseline. Record visual differences separately from functional impact.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Unstable or mismatched baseline | Document confounders; do not approve a new baseline. | Conditions match or an inspection-only result is stated. |
| Private content | Use approved safe data or omit capture. | The evidence can be retained safely. |

## Result and verification

Return the affected region, conditions, measurements, inspected image location if retained, user consequence and comparison limitations.

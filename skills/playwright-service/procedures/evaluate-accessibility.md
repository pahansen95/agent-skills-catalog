# Evaluate accessibility

**Use when** checking semantic exposure, keyboard access or specific accessibility criteria.

**Result** — Evidence for named checks, not blanket conformance.

## Inputs and boundaries

Define the task, input modality, relevant [keyboard conventions](../references/accessibility.md) and any required standard or assistive technology.

## Steps

### 1. Start from a known location

Without clicking the target, record the first focusable control. Follow Tab
and reverse traversal. Inspect visible focus, order and unobstructed access.

### 2. Exercise interaction

Use the widget’s expected keys. Test activation, dismissal, correction and
focus restoration. Compare focus ownership with roles, names, state and error
associations. Capture a relevant accessibility snapshot and rendered view if
permitted. For visual criteria measure actual colors, zoom and reflow.

### 3. Check alternative explanations

Compare a native control under the same platform settings. Record alternative
keys separately. Inspect specific assistive output only when actually available.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Keyboard path fails | Record where traversal stopped; do not substitute a pointer pass. | A control comparison or authorized retest is possible. |
| No screen reader | Limit claims to exposed semantics and observed keys. | Actual assistive output is available or the limit is reported. |

## Result and verification

Report exact keys, focused elements, visible outcomes, applicable criterion, exception and missing checks. A shortcut does not override a failed required sequence.

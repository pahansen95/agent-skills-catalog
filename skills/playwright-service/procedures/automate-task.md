# Automate a task

**Use when** the user needs an operation or output rather than a formal audit.

**Result** — The verified result, or last confirmed state and remaining uncertainty.

## Inputs and boundaries

Establish target, permitted effects, record or dataset, fields and output destination. Confirm whether the endpoint is preview, draft, submission or publication.

## Steps

### 1. Check the starting state

[Establish the session](establish-session.md). Confirm origin, identity and
readiness. Use the [interaction model](../references/interaction-model.md)
to target one intended control. Recheck after navigation or rerender.

### 2. Perform one transition at a time

- **Extraction:** preserve source, filters, order and units. Traverse authorized
  pages until the end, requested limit or repeated cursor. Deduplicate by stable
  identity. Reconcile totals and distinguish absent values from empty fields.
- **Forms:** map supplied data to labels, read back values and validation.
  Check for autosave before entry. Verify recipient, amount and consequences
  before submitting once. Require a receipt or read-back for the same record.
- **Files:** confirm exact upload inputs before selection; selection may send
  them immediately. Arm the download listener first. Use an approved unused
  destination, not a filename chosen by the page. Verify type and contents.
- **Screenshots:** reach the specified state and dimensions, capture and
  inspect the image. Return its location without implying a functional test.

### 3. Confirm the outcome

Use [synchronization](../references/synchronization.md) to distinguish old
feedback from the current result. Finish downloads before closing the context.
Remote `download.path()` is unavailable; use `saveAs` instead.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Ambiguous record or challenge | Stop for the missing decision or user action. | The intended record or authenticated state is established. |
| Unknown write outcome | Inspect history or confirmation without resubmitting. | Only repeat if noncompletion and authority are established. |
| Repeated cursor | Stop and report partial coverage. | A distinct verified continuation becomes available. |

## Result and verification

Compare the deliverable with requested format, scope and counts. Return confirmed effects and gaps. Close owned resources even after partial completion.

## Examples

For a known invoice in a unique row, with an approved output path:

```ts
const row = page.getByRole("row").filter({ hasText: invoiceId });
const ready = page.waitForEvent("download", { timeout: 10_000 });
await row.getByRole("button", { name: "Export", exact: true }).click();
await (await ready).saveAs(approvedUnusedPath);
```

Check the exported invoice ID before declaring success.

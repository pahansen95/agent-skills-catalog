# Report findings

**Use when** planning evidence collection or delivering results. A routine operation needs only a concise result.

**Result** — A verifiable answer with bounded claims and safe artifact handling.

## Inputs and boundaries

Identify the handoff audience, approved destination, permitted captures and retention requirements. Do not write reports automatically.

## Steps

### 1. Select evidence before the run

Use [evidence limits](../references/evidence.md). Choose unique paths for
variants and retries. For an authorized trace, start
`await context.tracing.start({ screenshots: true, snapshots: true })` before
interaction. Record assertions separately. Skip sensitive capture when safe
handling is unclear.

### 2. Preserve the observation

Capture the failing state before retry or navigation. Finish downloads and
`await context.tracing.stop({ path })` if started. Use nested `finally` blocks
so capture errors cannot prevent closing owned contexts and connections.
Inspect retained images and verify files and trace archives are readable.
Remove disposable evidence, not requested deliverables.

### 3. Match the output to the decision

For automation give the confirmed result, persistent effects and gaps. Use a
[defect report](../assets/defect-report.md) for reproduction and a
[QA report](../assets/qa-report.md) to summarize coverage. Lead with harm or
blocked goals, then significant workarounds, then local friction. Explain
priority through impact and reach rather than invented prevalence.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Capture unavailable | State the missing evidence and any independent support. | A narrower claim can be made or the check is repeated safely. |
| Cleanup failed | Identify remaining resources without exposing private data. | The owner resolves them or accepts the handoff. |

## Result and verification

Compare every claim to its source. Account for each requested case, failed attempts, environment limits and artifacts. Distinguish suggested corrections from verified fixes.

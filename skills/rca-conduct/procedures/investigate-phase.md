# Investigate a phase

**Use when** the next bounded phase is ready and its dependencies have been reviewed.

**Result** — A [phase record](../assets/phase-record.md) with an immutable prediction, cited findings, review and handoff.

## Inputs and boundaries

Use the phase boundaries, source inventory, prior verified findings and open questions. Work on one phase at a time. The lead owns the prediction and verification even when another reader assists.

## Steps

### 1. Commit the prediction

Before opening new phase material, write a user-visible, ordered prediction in the trace. Describe the expected symbols, call order, inputs, returns, state changes and applicable requirements as relevant. Identify a result that would contradict the prediction. Label assumptions and unknowns. Never backdate or rewrite the prediction.

### 2. Read within the boundaries

Examine the relevant participant code and requirements. Include adjacent callers, configuration, state and logging when they affect the transition. Record primary citations, all divergences and questions for later phases. For explicitly authorised delegation, provide the [phase brief](../assets/phase-brief.md). Require the same evidence from a local read.

### 3. Verify the findings

Check the report for missing evidence or unexplained differences. The lead opens each load-bearing primary locator and compares the exact claim with the evidence, including surrounding conditions. Record accepted, qualified, rejected and unresolved findings. Exclude unsupported claims from the next prediction.

### 4. Update the trace

Carry the verified exit state forward. Update each question’s origin, likely and actual answering phases, evidence and status. Preserve answered and out-of-scope items. Route contradictions to [handle refutation](handle-refutation.md) before the next phase. Report progress, changes to the hypothesis and any recorded delegation cost.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| Evidence seen before prediction | Mark it as prior knowledge. Never claim a prospective match. | A new observation can distinguish alternatives. |
| Incomplete reader report | Request missing locators or inspect the primary material directly. | Required claims are verified or explicitly withheld. |
| Missing link blocks the next phase | Preserve the unresolved boundary and pause dependent work. | Evidence resolves the link or scope changes. |

## Result and verification

Check prediction order, primary locators and the review of each consequential claim. The next phase may rely only on verified findings. A ruled-out candidate is a valid phase outcome.

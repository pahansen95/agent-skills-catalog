# Execute a test case

**Use when** a functional, reproduction or regression check has a defined expectation.

**Result** — A scoped verdict with original observations and repeatable steps.

## Inputs and boundaries

Use the [case record](../assets/test-case.md) when repeatability matters. Confirm build, initial state, input, oracle, control and cleanup permission.

## Steps

### 1. Establish the baseline

[Open the requested session](establish-session.md). Verify fixture values
and negative preconditions. Attach relevant page-error, response and event
listeners before acting. Avoid collecting private payloads.

### 2. Exercise the real path

Follow [interaction patterns](../references/interaction-model.md) and
[readiness checks](../references/synchronization.md). Compare intermediate
feedback and final state with independent data. For persistence check reload,
history or an independent context as appropriate. For latency measure the
agreed start and usable end state under recorded conditions.

### 3. Challenge the result

Exercise the control, retain initial failures and vary one factor if safe.
For a correction repeat the original failing input and a neighboring case.
Record cleanup of server data separately from closing the browser.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Unexpected result | Preserve evidence and [classify the failure](diagnose-failure.md). | A valid comparison is possible or a limitation is recorded. |
| Retry succeeds | Retain both outcomes and report intermittency. | A stable explanation or bounded finding is available. |

## Result and verification

Assign a [verdict](../references/evidence.md) only for the tested conditions. Return steps, expected and actual results, artifacts and remaining effects.

# Conduct an exploratory review

**Use when** the objective is to discover friction or unexpected behavior without a complete test script.

**Result** — A bounded set of observations, reproducible cases and unanswered questions.

## Inputs and boundaries

Identify the user, surfaces, test data, authorized actions and stopping budget. No production mutations merely to induce an error.

## Steps

### 1. Set a charter

Choose one question, such as whether a draft can be recovered after invalid
input. Identify a normal route and a plausible alternative or interruption.

### 2. Explore within bounds

Use [task automation](automate-task.md) without implementation shortcuts.
Record transitions, visible feedback and the first divergence. Follow a lead
only if it answers the charter and stays within authority. Include a return
path or recovery attempt where safe.

### 3. Reduce findings

Revisit a suspected issue from a known start and remove irrelevant steps.
Convert a repeatable discrepancy to a [test case](../assets/test-case.md).
Stop when the goal or budget is reached; list unvisited branches.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Insufficient expectation | Label the observation or usability hypothesis. | A criterion becomes available or the bounded review ends. |
| Side effect outside scope | Preserve the last safe state. | The user supplies authority or a disposable alternative. |

## Result and verification

Separate reproduced findings from one-off observations and predictions. Return the charter, explored paths, stopping reason and highest-value next check.

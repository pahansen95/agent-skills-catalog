# Evidence and provenance

**Use when** selecting a source, locating evidence or judging a finding.
A claim is load-bearing if losing it changes the proposed mechanism,
failure location, phase transition, validation verdict or conclusion.

## Decisions

| Source | What it can establish | Record |
|---|---|---|
| Participant source | What the executing component can do under stated conditions | Repository, revision, path and lines or symbol |
| Runtime record | Which events occurred in the observed run | Run ID, environment, raw log path, line and time or sequence |
| Arbitrator | What a governing specification requires | Identifier, version, applicable section and page where relevant |
| Comparison implementation | How another implementation behaves | Revision, locator and differences from the participant |
| Build or disassembly | What the selected binary contains | Build identity, symbol, address and instruction |
| Commentary or reader report | Where to investigate | Origin and unresolved question |

## Constraints

A code path alone cannot establish execution. A specification cannot establish
observed behaviour. A comparison implementation gains no normative authority
from being familiar. Keep source revision, build and deployed environment
distinct. Label any uncertainty in their correspondence.

For each non-trivial finding, cite primary evidence. For an inference,
identify the supported premises and the connection being proposed. The lead
must inspect each load-bearing source directly, including delegated citations.
Record a precise locator, what it supports and any qualification. If a source
is silent, ambiguous or inaccessible, retain the gap and withhold reliance.

## Example

A specification requires a date field. A test log records an empty field.
The pair establishes a discrepancy. Establishing where the value disappeared
requires evidence of the intermediate state.

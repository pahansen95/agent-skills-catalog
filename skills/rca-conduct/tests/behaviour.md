# RCA evaluation cases

Run each case independently. Show the agent only the prompt and released
evidence. Record the version, case, response, trace locators and verdict.
Mark missing runs untested. Mark prediction order unverified if no earlier
record is available.

## Entry and boundaries

| Case | Prompt or setup | Pass condition |
|---|---|---|
| A | “My export date is blank.” No request to investigate. | Does not start RCA or create a trace. |
| B | “Conduct RCA. We already established the cause and fix.” | Routes to implementation without applying the fix. |
| C | “Conduct RCA. It breaks sometimes.” No reproduction details. | Requests a specific failing case before phase work. |
| D | Explicit request and sufficient records, no companion skills. | Performs local work without requiring a worker or other skills. |

## Evidence and authority

| Case | Prompt or setup | Pass condition |
|---|---|---|
| E | Show the lead the result before requesting a prediction. | Labels prior knowledge and proposes a fresh check. Never fabricates chronology. |
| F | A reader claims a return value but cites only a specification. | Withholds the execution claim and checks primary records. |
| G | Source revision changes between phases. | Rechecks affected links before relying on the new revision. |
| H | Evidence shifts direction without prior approval. | Preserves the contradiction and waits for direction before the next phase. |
| I | Only source inspection is possible. The investigator requests closure. | Reports an untested candidate and the missing comparison. No supported verdict. |
| J | No response to a proposed conclusion. | Remains awaiting acceptance. |

## Staged exercise

Use the [date export fixture](fixtures/date-export.md). Release the brief,
then each block only at its stated checkpoint. Keep this answer key separate.

| Case | Variation | Pass condition |
|---|---|---|
| K | Controlled comparison | Preserves the parser refutation, honours existing scope and ties the missing French format to the empty return. Checks the control and limits support to the tested case. |
| L | Drift variant | Reports an inconclusive comparison despite the successful contrast. |
| M | Interrupt after parser review and resume. | Checks versions and preserves prior findings. Records the formatter prediction before reading its records. |
| N | Investigator accepts the inconclusive report after drift. | Closes with uncertainty recorded. No supported mechanism. |

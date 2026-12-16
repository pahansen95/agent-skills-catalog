# Investigation states

**Use when** stopping, resuming or deciding whether an investigation can close.

## State transitions

Track execution separately from the verdict for each candidate. Record the
event, prior and new state, reason, authority and next action in the trace.

| From | Event | To | Required record |
|---|---|---|---|
| Requested | Scope fits and activation is explicit | Active | Question, limits, original hypothesis |
| Requested | Mechanism known | Declined | Return the engineering or implementation task. |
| Requested | Symptom insufficient | Awaiting input | Identify the missing observation. |
| Awaiting input | New observation supplied | Requested | Recheck the original question and scope. |
| Active | Required input, permission or direction missing | Suspended | Blocker and exact resume point |
| Suspended | Blocker resolved | Active | Decision and rechecked versions |
| Active | Candidate refuted within authorised scope | Active | Refutation and affected phases |
| Active | Supported answer or bounded inconclusive report ready | Awaiting acceptance | Proposed outcome and remaining gaps |
| Awaiting acceptance | Investigator requests further work | Active | Revised question or checks |
| Awaiting acceptance | Investigator accepts the recorded outcome | Concluded | Acceptance and final scope |
| Any open state | Investigator ends the work | Terminated | Partial record and outstanding questions |

## Verdicts

Use **untested**, **supported**, **refuted** or **inconclusive** for a
specific candidate and scope. A refuted candidate does not itself answer
the investigation. An untested candidate stays untested even if the user
accepts an inconclusive report. Only a supported conclusion establishes
a mechanism under this method.

## Resume checks

Read the last decision, open questions, pinned versions, active phase and
original predictions. Recheck authority and environment. Preserve existing
results if anything changed, identify invalidated links and open a new
versioned comparison before proceeding. Never fill in a missing prediction
as if it preceded an observation.

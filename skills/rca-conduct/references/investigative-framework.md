# Investigative framework

**Use when** assigning responsibilities or deciding whether an investigation
can proceed. The unit of work is one observed software defect and a question
the investigator wants answered.

## Responsibilities

| Role | Decisions | Boundary |
|---|---|---|
| Investigator (user) | Question, scope, material changes, acceptance and stopping | Existing decisions stand while their conditions hold. |
| Investigation lead | Predictions, phase boundaries, trace, synthesis, direct verification and test design | Cannot delegate acceptance of evidence or expand scope. |
| Reader | Locate and report evidence within a phase | Returns citations and divergences. Cannot choose the next phase or approve a conclusion. |

The lead normally performs the reading. Use another reader only when
explicitly authorised. An assigned reader needs the same pinned material
and a bounded brief. The method works without delegation.

## Decisions

| Situation | Action | Check |
|---|---|---|
| A fix is suggested before the cause is known | Record it separately from the entering hypothesis. | Could evidence still rule out the proposed fix’s premise? |
| A phase seems obvious | State the predicted result and a disconfirming observation before reading. | Does the record distinguish prior knowledge from a new finding? |
| A report appears convincing | Reopen the primary evidence behind each consequential claim. | Would removing that source break the chain? |
| A result changes direction | Finish the current review, preserve the old account and check the user’s scope decision. | Is the next action covered? |
| Only one environment was tested | Bind the conclusion to that environment. | Are untested variants visible? |

## Constraints

Keep dated or ordered records of predictions, observed results and corrections.
A retrospective reconstruction can establish context but cannot count as
a prospective test. Preserve the original even when a correction is obvious.
The trace records observations, decisions and evidence needed for review.

The investigation ends at an explanation or documented limit. A proposal
to fix the defect is separate from permission to change the system.

# Draft and review a unit

**Use when** one unit is active. Skip for outline-only work.

**Result** — A reviewed unit or a precise report of what prevents acceptance.

## Inputs and boundaries

| Behaviour | Inputs | Required output |
|---|---|---|
| Draft | Brief, unit purpose, outline, text so far and constraints | Candidate text that fulfils the unit’s purpose within scope. |
| Review | Candidate, acceptance criteria, opening and related units | A pass or findings tied to specific passages and unmet criteria. |

Use the defaults below unless the caller supplies substitutes. A substitute
must preserve both contracts. Adding a voice or evidence check cannot remove
a required review.

## Steps

### 1. Confirm the unit

Match the active unit to a requirement. Identify the facts and definitions
it relies on. If its purpose is unclear or overlaps another unit, use the
[outline decisions](../references/outline.md#decisions) and update the
tracker before drafting.

### 2. Draft against the purpose

Write the passage in the requested register. Connect it to what the reader
already knows. Include the conditions, evidence and examples needed to
fulfil its purpose. Preserve supplied wording where required.

### 3. Review the candidate

Check that the passage answers the intended question, follows the opening
and previous units, and uses shared terminology and conventions consistently.
Apply any additional acceptance criteria. For each failure, identify the
affected passage, consequence and correction needed.

### 4. Resolve and record

Repair findings and repeat the affected checks. If a change invalidates
another unit, return that unit to pending with the reason. Complete the
active unit only after all its findings are resolved. Return its reviewed
text and status to the workflow.

## Exceptions

| Condition | Response | Resume when |
|---|---|---|
| A missing prerequisite blocks progress | Return the current unit to pending. Identify the prerequisite. | The prerequisite can be handled or supplied. |
| A change requires restructuring | Preserve fixed sections and revise only flexible parts. | Each requirement has a home and only one unit is active. |
| A requested checkpoint arrives | Preserve the latest text, review status and next action. | The caller releases the checkpoint. |
| No allowed revision can resolve a finding | Stop and explain the conflicting constraints. | The caller resolves the conflict or changes scope. |

## Result and verification

Confirm that the tracker matches the latest text. A completed unit has no
unresolved finding. A paused unit retains its next action. Report any
dependent units that need another review.

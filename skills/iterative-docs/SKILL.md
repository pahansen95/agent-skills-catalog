---
name: iterative-docs
description: >-
  Draft or substantially revise a multi-part document one coherent unit at
  a time. Use for specifications, plans, guides and reports that benefit
  from a revisable outline, serial review and a final coherence check.
license: LICENSE
metadata:
  version: "2.1.0"
---

# Iterative document writing

Turn a brief into a complete document. Give each part a clear purpose,
resolve its review findings and check that the parts work together.

## Scope

Use for a new document or a substantial revision where decisions in one
part affect others. For an isolated edit, a short answer or a review-only
request, perform just the requested work. If the caller requests an outline
only, stop at that boundary.

## Inputs and boundaries

Identify the audience, intended outcome, supplied material, required
structure and acceptance criteria. Preserve fixed headings, voice,
format, sourcing rules and explicit checkpoints. If a missing detail
prevents a reliable decision, identify the affected unit before asking
for input. Do not invent facts to finish it.

## Workflow

### 1. Establish the outline

Write the title and a substantive opening that gives the reader the
purpose or thesis and the shape of the document. For an investigation,
state the question and scope without predicting the conclusion. Use an
existing overview when the format is fixed.

Give each planned unit a reader question or deliverable. Order prerequisites
before their dependants where the structure allows. Use the
[outline decisions](references/outline.md) when a unit covers too much,
duplicates another or conflicts with a fixed heading.

### 2. Track the work

Use an existing tracker or a simple working checklist. Record each unit’s
purpose and state. Only one unit may be active. No separate file is required.

| State | Enter when | Leave when |
|---|---|---|
| Pending | Work is planned or a previous review has been invalidated. | Select it as the next active unit. |
| Active | Drafting or review begins. | Review passes, or the unit returns to pending with the reason recorded. |
| Complete | The latest text passed all applicable checks. | A change affects its meaning, dependencies or acceptance criteria. |

### 3. Draft and review serially

Choose the next pending unit. Follow [draft and review a unit](procedures/draft-and-review.md).
Reconcile the outline and tracker whenever scope changes. Reopen affected
units even if they previously passed. Leave unaffected units complete.

Continue in the same turn when possible. Pause only at a requested checkpoint,
a required input or an execution boundary. Record the active unit, unresolved
findings and next action. On resumption, compare that record with the latest
brief and text before continuing.

### 4. Review the whole document

Read from the opening through the conclusion. Match the promises in the
introduction to the body. Check transitions, shared terms, references,
citations, formatting and unresolved placeholders. Reopen affected units
for any material correction. Repeat the whole-document check after repairs.

## Configuration

| Setting | Default | Adaptation | Limit |
|---|---|---|---|
| Unit size | One section | Split or group material by reader task. | Each unit must be independently reviewable. |
| Outline revision | Enabled for flexible parts | Freeze specified headings or the entire structure. | Internal drafting units may differ from published sections. |
| Checkpoints | Continue after each successful review | Pause at milestones the caller specifies. | A unit boundary alone does not require approval. |

## Composition

Draft and Review are replaceable behaviours. Their
[contracts](procedures/draft-and-review.md#inputs-and-boundaries) apply
whether the agent works directly or uses another skill. No other skill is
required. The surrounding workflow owns acceptance and release.

For example, apply plain-language constraints during drafting and review.
When checking provenance, a visible evidence gap may satisfy a disclosure
rule but still fail a requirement for sourced claims. Resolve that conflict
before completing the unit. For an append-only record, preserve earlier
observations and add corrections in the permitted location.

## Conformance

Compare the brief, current outline and delivered text. Every required unit
must be present, reviewed in its current form and consistent with the
opening. No pending work, placeholders or unresolved review findings may
remain at completion.

Use the reviewed text and tracker to establish coverage. When sequence must
be auditable, retain the review outcome and any reopening reason with each
unit as work proceeds. A final document alone cannot demonstrate review order.
If blocked, return the completed scope, exact obstacle and next action.

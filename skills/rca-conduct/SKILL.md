---
name: rca-conduct
description: >-
  Investigate a specific reproducible software defect whose causal mechanism
  is unknown. Start only on an explicit request for root-cause analysis.
  Record predictions before inspection, verify causal links and test them
  against controls. Report a supported mechanism or the limits of the evidence.
license: LICENSE
metadata:
  version: "2.0.0"
---

# Conduct root-cause analysis

Explain how a specific symptom arose and what evidence could disprove the
explanation. Keep a reviewable investigation trace and return a bounded report.

## Scope and activation

Start only on an explicit request. A user describing a defect may be offered
an investigation. Wait for direction before starting one. When the mechanism
is known, route to engineering or implementation as appropriate.

Keep to the authorised question, materials and environment. Do not change
production, implement fixes, deploy, publish or archive as part of RCA.
An existing intervention may be evaluated only in an authorised test setting.

## Requirements

Identify the question, reproducible symptom, investigator, permitted scope
and trace location. Establish source access and a valid comparison before
relying on them. Record missing prerequisites at the step they affect.

The investigator owns scope and acceptance. The lead owns predictions,
direct verification, synthesis and validation. Read the
[investigative framework](references/investigative-framework.md) when
responsibilities overlap. A single lead can perform all reading.

## Governing rules

| Rule | Obligation | Evidence |
|---|---|---|
| R1 Independence | Separate observations, entering hypotheses and proposed fixes. | Original question and contrasting cases |
| R2 Falsifiability | State what result could challenge each candidate. | Prospective prediction and counterexample |
| R3 Temporal integrity | Record each prediction before new phase material. Append corrections. | Ordered, preserved phase records |
| R4 Provenance | Cite primary sources for every non-trivial finding. Directly check every load-bearing citation. | Lead’s review and locators |
| R5 Causal continuity | Connect each handoff from trigger to symptom. Label missing links. | Phase index and verified transitions |
| R6 Refutation retention | Preserve rejected claims and revisit dependent conclusions. | Refutation register and scope decisions |
| R7 Controlled validation | Predesign a discriminating test with an unchanged control. | Plan, raw results and comparison |
| R8 Bounded conclusions | State supported scope, alternatives and untested conditions. | Report and investigator response |

## Workflow

Read each procedure when its trigger holds. Maintain one active phase.
The investigation may revisit a step whenever evidence changes.

| Stage | Procedure | Advance when |
|---|---|---|
| Frame | [Qualify the investigation](procedures/qualify-investigation.md) | The mechanism is unknown and the question is in scope. |
| Observe | [Establish observations](procedures/establish-observations.md) | The failure and comparison conditions are distinguished. |
| Orient if needed | [Establish the system model](procedures/establish-system-model.md) | The next handoff is intelligible. |
| Prepare | [Assemble sources](procedures/assemble-sources.md) | Relevant versions and gaps are identified. |
| Map | [Decompose the causal chain](procedures/decompose-causal-chain.md) | Each phase has an entry, exit and dependencies. |
| Investigate | [Investigate a phase](procedures/investigate-phase.md) | Its findings are reviewed. Repeat for the next dependent phase. |
| Reassess at any stage | [Handle a refutation](procedures/handle-refutation.md) | Dependent claims are revisited and the next direction is authorised. |
| Test | [Validate the mechanism](procedures/validate-mechanism.md) | The candidate has a scoped verdict or a recorded blocker. |
| Report | [Conclude the investigation](procedures/conclude-investigation.md) | The investigator accepts the answer or acknowledges the evidentiary limit. |

Before a material change in direction, finish reviewing the current evidence
and stop. Honour any existing decision covering the change. Otherwise present
the alternatives and wait. For interruption, resumption or closure, follow
[investigation states](references/investigation-states.md).

## Select supporting material

| Question | Reference or asset |
|---|---|
| How should the record start? | [Investigation trace](assets/investigation-trace.md) |
| What does this link establish? | [Causal model](references/causal-model.md) |
| What can this evidence support? | [Evidence and provenance](references/evidence-and-provenance.md) |
| What must be recorded per phase? | [Phase record](assets/phase-record.md) |
| What may another reader inspect? | [Phase brief](assets/phase-brief.md) |
| Can this comparison discriminate the cause? | [Experimental design](references/experimental-design.md) and [validation plan](assets/validation-plan.md) |
| What should the investigator receive? | [Investigation report](assets/investigation-report.md) |
| How did a prior investigation evolve? | [Historical example](references/qemu-hvf-kexec-example.md), for illustration only |

Use the assets as sections in one trace or separate linked records. A
project format may replace them if it preserves the same evidence and order.

## Composition

No other skill is required. Compatible implementations may supply these
behaviours within the following limits.

| Capability | Example | Limit |
|---|---|---|
| Evidence assessment | `epistemic` | Unsupported assertions and gaps cannot support a causal link. |
| Incremental documentation | `iterative-docs` | Preserve predictions, observations and refutations across revisions. |
| Editorial review | `plain-language` | Keep raw evidence exact and uncertainty visible. |
| Bounded reading | `coro-develop` | Delegate only with explicit permission. The lead retains all verdicts and verifies citations directly. |

## Conformance

A supported answer requires reviewed evidence for each consequential link,
a valid unchanged control and a discriminating match to recorded predictions.
Withhold the mechanism if any requirement fails. Report unresolved uncertainty
instead. Distinguish a failed test, an inconclusive comparison and a test that
never ran. Keep unanswered questions visible.

Acceptance is a separate decision. Record the investigator’s response and
stop when the original question or a bounded inconclusive outcome is accepted.
Silence cannot close the investigation.

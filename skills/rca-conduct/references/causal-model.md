# Causal model

**Use when** deciding what connects two observations, where to divide a
phase or whether a candidate explains the symptom.

## Concepts

| Term | Meaning | Test |
|---|---|---|
| Observation | Recorded event under stated conditions | Can the reviewer locate the raw record? |
| Hypothesis | Candidate explanation | Which rival would predict something different? |
| Prediction | Expected observable consequence recorded before a check | What result would count against it? |
| Phase | Runtime segment with an entry and exit | Which state crosses the handoff? |
| Finding | Assertion supported by inspected primary evidence | Does the evidence cover this version and path? |
| Divergence | Mismatch between expectation and evidence | Does it challenge a required link or a secondary detail? |
| Refutation | Evidence inconsistent with a claim under its stated conditions | Have measurement error and changed conditions been addressed? |

## Decisions

| Situation | Action | Check |
|---|---|---|
| Two events occur together | Treat the association as a lead. Identify a possible transfer of state. | Could a third condition explain both? |
| A condition appears necessary | Seek an occurrence of the symptom without it. | A valid counterexample defeats necessity within scope. |
| A condition appears sufficient | Seek a case with the condition but no symptom. | A valid counterexample defeats sufficiency within scope. |
| A factor changes frequency or severity | Describe it as a possible contributor. | Does the proposed mechanism still need other conditions? |
| Behaviour crosses a boundary | Record the producer, state, consumer and consequence. | Does the entry to the next phase match the previous exit? |

## Constraints

Keep alternatives until discriminating evidence excludes them. A proposed
change that eliminates a symptom may also bypass the mechanism entirely.

## Example

If a report prints blank dates only after a locale switch, the switch
identifies a condition. To explain the blank output, establish which value
crossed from the parser to the formatter and what the formatter did with it.

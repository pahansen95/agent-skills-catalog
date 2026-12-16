# Experimental design

**Use when** choosing a discriminating check or interpreting a validation run.

## Concepts

The unchanged control preserves the original conditions. The test case
changes a specified factor or compares an existing contrasting observation.
A confounder changes alongside that factor and could explain the result.

## Decisions

| Observation | Verdict | Next action |
|---|---|---|
| Valid control, predicted contrast, verified links and a discriminating result | Supported within tested scope | Record surviving alternatives and limits. |
| Valid conditions and a result inconsistent with a required prediction | Refuted | Preserve the result and revisit the affected claim. |
| Control drifts, signal missing or cases differ on an uncontrolled axis | Inconclusive | Identify the missing comparison or measurement. |
| Rival mechanisms predict the same observed contrast | Inconclusive for choosing between them | Narrow the claim or design a distinguishing check. |
| Test cannot run in scope | Untested | Record the blocker. No empirical verdict exists. |

## Constraints

Define signals, tolerances, repetitions and expected variation before
measurement when timing or intermittent behaviour matters. Run controls
close enough to expose drift. Retain failed runs. A matching result never
licenses a claim about untested versions.

## Example

A date disappears only in one locale. Comparing two different builds with
different locales confounds the explanation. Compare the same build and input
across locales, retaining the original case. If both parser and formatter
hypotheses predict the same output, inspect the intermediate value before
claiming either component is responsible.

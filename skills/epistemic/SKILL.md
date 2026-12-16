---
name: epistemic
description: >-
  Trace factual claims to examined evidence or mark them explicitly as
  unsupported. Use when drafting, revising or reviewing material that needs
  citations, provenance or a check of its evidentiary basis.
license: LICENSE
metadata:
  version: "0.2.0"
---

# Claim provenance

Make it possible to tell which assertions the evidence supports, who takes
responsibility for the others and what remains unknown.

## Scope

Apply to checkable assertions in the requested material, including numbers,
captions, tables, quotations and factual premises inside recommendations.
Skip pure preferences, instructions and clearly hypothetical examples unless
they contain claims about the world.

The caller chooses what to assert, how far to research and whether to edit.
In review mode, return findings against the original passages. Do not silently
rewrite the document or expand the search.

## Requirements

Identify the material in scope, permitted sources and any required authority
order. Use the available pool when no additional research is requested.
Missing evidence can be a valid outcome. Missing text to review requires
the caller to supply or identify it.

## Claim status

Assign exactly one status to each independently checkable assertion.

| Status | Condition | What the reader sees |
|---|---|---|
| Sourced | Examined evidence supports the full assertion at the stated scope and strength. | A citation that resolves to the supporting material. |
| Claim | The author explicitly stands behind an unsupported assertion and the task permits that fallback. | An attributed statement visibly labelled as unsourced. |
| Gap | Support is missing, contradictory or insufficient and no permitted assertion resolves the issue. | A specific statement of what could not be established. |

An unchecked assertion has no status and fails coverage. Never use Claim
to speak on someone’s behalf without a basis. An attributed statement and
the truth of what was said are separate claims.

## Application

1. Split a passage wherever one part could be true while another is false.
   Preserve dates, populations, units, exceptions and degrees of certainty.
2. Consult eligible sources in order. Inspect the relevant passage, table
   or observation in context. Stop at the first sufficient support unless
   further checks are required or contrary evidence is already known.
3. Apply the configured verification. For partial support, competing accounts
   or stronger verification, follow [assess support](procedures/assess-support.md).
   Use the [evidence decisions](references/evidence.md) to distinguish
   observation, attribution and inference.
4. Cite or visibly label each assertion. Put the marker close enough to
   identify exactly what it covers. In review mode, identify where the
   marker or label belongs.
5. Check coverage again in the final wording. Revisit any claim whose
   meaning or citation changed during editing.

## Configuration

| Setting | Default | Alternatives and limits |
|---|---|---|
| Consult order | Domain authority for the specific question | Follow a supplied hierarchy. Explain material uncertainty about which source governs. |
| Verification | Off | Direct-source or adversarial review adds scrutiny. Every mode requires examining the cited material. |
| Author-authority | On | Turn off to allow only Sourced or Gap. On permits, but never presumes, author responsibility. |
| Citation style | Footnote markers and a Sources section | Inline or endnotes may replace them when the output requires it. |
| De-duplication | On | Reuse a source entry with distinct locators. Separate entries when required by the citation style. |

## Composition

A drafting workflow can submit one unit at a time. Return citations,
unsupported labels and unresolved findings with that unit. Reconcile source
identities and markers when units are assembled. A stricter evidence policy
may block release even when every claim has a status.

## Conformance

Read from assertions to sources, then from markers back to assertions.
Every factual assertion must have one status, every marker one unambiguous
entry, and every cited passage must support the words it accompanies.
An explicit Gap completes classification but cannot satisfy a requirement
for positive evidence. Report any unchecked scope separately.

Ordinarily the citations and labels are the record. For a requested audit,
include the passage, status, source and locator if available, check performed
and any unresolved limitation. No separate file is required.

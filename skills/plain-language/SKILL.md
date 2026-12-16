---
name: plain-language
description: >-
  Write, revise or evaluate communication so the intended reader can find,
  understand and use it. Apply to answers, instructions, explanations, forms
  and reports. Use the separate organisational assessment only on request.
compatibility: Optional audit scripts use TypeScript ES modules and Node-compatible file and process APIs.
metadata:
  version: "2.2.0"
---

# Plain language

Help the reader reach the right decision or action while preserving the
author's meaning. Apply the rules where a choice arises in the surrounding
work. A short answer can satisfy them in a single sentence.

## Scope

- Apply to language, organisation and presentation that the author can change.
- Preserve verbatim passages, identifiers, commands and mandated wording.
  Explain them alongside the original when the reader needs help.
- Leave factual research, policy decisions and document production to the
  surrounding task. Flag a missing fact when it prevents a reliable edit.
- Use the reader's language and conventions. English examples and automated
  thresholds do not establish rules for another language.

## Governing principles

| Principle | Decision to check | Apply |
|---|---|---|
| Relevance | Which details change the reader’s decision? | R1 |
| Findability | Can the reader locate the right path before reading the detail? | R2 |
| Understandability | Will the reader interpret the words and relationships as intended? | R3, R4, R6 |
| Usability | Can the reader act or explain the answer with the information given? | R5, evaluation |

Preserve meaning across all four. If shortening a passage hides a condition,
restore the condition and simplify the surrounding structure instead. Treat
word counts, heading depth, readability scores and word lists as prompts
for inspection. Enforce a fixed limit only when the task or medium requires
it. If the limit prevents an accurate answer, identify the conflict.

## Reader and purpose

Identify who will use the communication, what they already know, what they
need to decide or do, and where they will read it. Use the brief and available
context. If plausible audiences need different answers, separate their paths.
Ask for clarification only when the missing distinction changes the result
and the available context cannot resolve it.

Choose a concrete check. For a notice, can a reader tell whether it applies
and when to act? For an explanation, can they restate the distinction that
matters? For an instruction, can they complete the task and recognise success?

## Rules

### R1 — Select information for the reader

Lead with the answer or decision the reader needs. Include the conditions
that change it. Move supporting detail after the answer unless the reader
needs it first to avoid a mistake. If removing a detail would change the
decision for a plausible reader, keep it where that reader will see it.

### R2 — Make the right path easy to find

When readers scan for different answers, label sections with the tasks or
questions that distinguish them. Put common information once and separate
diverging instructions. Use numbered steps when order matters and a table
when comparing the same properties across options. Check whether the labels
alone point each reader to the right place. Skip headings for a single
self-contained answer.

### R3 — Preserve distinctions when simplifying

Prefer a familiar word if it covers exactly the intended cases. Keep a
necessary technical term, explain it at first use for unfamiliar readers,
and use it consistently. Compare an ordinary case and an exception before
accepting a substitution. For example, replacing “two business days” with
“two days” can change a deadline over a weekend.

Keep quantities, units, uncertainty, citations, and the difference between
obligations, permissions and suggestions intact. If the source is ambiguous,
preserve the ambiguity and identify the question that would resolve it.

### R4 — Make relationships explicit

When responsibility matters, name the actor and action. If the actor is
unknown, describe the event without inventing one. Replace an ambiguous
pronoun with its referent. Split nested clauses when a reader must hold
several conditions in mind. Reconnect each condition to the outcome it
controls. Check who does what, when and under which exception.

### R5 — Make action and recovery possible

For instructions, give prerequisites before the dependent action. Separate
actions that readers must check independently. Name the expected result and
a known recovery step when failure is plausible. Use literal labels from the
interface. Walk the path with the information provided. Flag a missing step
or unknown recovery path instead of guessing. Explanations with no requested
action need no artificial next step.

### R6 — Reduce the effort of reading

When a passage is dense, identify its main point and state it early. Group
sentences that develop that point. Separate a second topic and show how
it connects. Replace a chain of nouns with an action when the actor and
relationship are known. Remove repeated wording only after checking whether
each term carries a different condition.

When a sentence contains several negatives, try stating who qualifies.
Compare both versions for a qualifying and a disqualifying case. Retain an
explicit prohibition when a positive rewrite would obscure it. If a rule is
still abstract, give a worked example and say where it stops applying.

## Application and composition

- **Compose.** Apply the relevant rules while drafting. Use the reader's
  question to choose what to lead with. Preserve the requested voice and format.
- **Revise.** Identify the specific obstacle, change the smallest passage
  that removes it, then compare the result with the source. If meaning shifts,
  restore the distinction and try another formulation.
- **Evaluate.** Locate each obstacle, name the affected reader and rule,
  explain the consequence, and propose a correction. In review-only work,
  leave the original intact.

Another workflow may choose the drafting order, evidence policy or review
cycle. Recheck affected claims and citations after an edit. When a binding
constraint prevents a useful change, preserve it and identify the remaining
reader difficulty. No other skill is required.

## Conformance

Check the reader's task against the final communication. Can the reader
locate the answer, interpret it accurately and use it with the supplied
information? Compare against the source for lost qualifications. Repair
failures and repeat the affected check. Report unresolved limits that
matter to the reader.

For ordinary work the communication itself can demonstrate the result.
For a formal review or uncertain outcome, use the
[reader evaluation procedure](procedures/evaluate-communication.md).
Distinguish inspection, a simulated task and observed reader behaviour.
Only the last supports claims about actual reader performance.

## Further guidance

Load only what the task calls for. Several references may apply together.

- For rights, duties or legal procedures, use [legal communication](references/legal-communication.md).
- For scientific explanations and figures, use [science communication](references/science-communication.md).
- For navigation, web links, forms and layout, use [document design](references/document-design.md).
- For an explicit request to assess or improve organisational practice, use
  [organisational criteria](references/organizational-implementation.md).
  For a requested audit, follow [assess an organisation](procedures/assess-organization.md).
- For rule provenance and optional comparisons, see [sources](references/sources.md).
  For individual federal recommendations, see the [coverage map](references/federal-guidance.md).
  The rules implement open guidance. They confer no standards certification.

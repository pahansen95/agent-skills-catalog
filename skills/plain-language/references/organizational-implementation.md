# Organisational implementation

**Use when** planning or assessing how an organisation produces clear content.
For a single document, use [reader evaluation](../procedures/evaluate-communication.md).

## Scope

Use the local model to distinguish documented practices from demonstrated use. Apply it only to the records and people covered by the assessment.

## Decisions

| Situation | Action | Check |
|---|---|---|
| What can a file establish? | [Evidence map](#evidence-map) | Confirm what the record shows in use. |
| What still needs confirmation? | [Evidence questions](#evidence-questions) | Separate missing evidence from a confirmed gap. |
| Which practices have been demonstrated? | [Local maturity criteria](#local-maturity-criteria) | Verify all lower levels first. |
| How do I run the assessment? | [Audit procedure](../procedures/assess-organization.md) | Check scope before running commands. |

## Constraints

This local model covers new and established organisations regardless of
whether they use AI. It does not establish compliance with any standard.
A single repository supports conclusions about the observed scope only.

## Interpreting evidence

The evidence sweep records names and paths only. A result marked not found means the local scan did not find it; it does not prove that the organisation lacks that practice or that the artefact is not elsewhere. Confirm quality, use, ownership, and organisation-wide coverage with the people and records in scope.

The local maturity model covers governance, capability, process, measurement, and culture. Its score is an evidence-supported lower bound. A `false` or unknown answer means the practice was not demonstrated in this audit, not that it is absent. Keep evidence beside each answer, and describe missing evidence separately from a confirmed gap.

### Evidence map

| Category | The sweep can locate | It can support | It cannot prove |
|---|---|---|---|
| `policy` | Plain-language policy and style-guide filenames | A documented policy or available guide | Ownership or that people use it |
| `review-workflow` | Review templates, workflow, process, and checklist files | A review step exists | That the step runs for every document |
| `automated-checks` | Prose-linter configuration and matching CI workflows | Checks exist in a workflow | That checks block release or cover every document type |
| `training` | Files in training or onboarding paths | Training material is available | That training ran or who attended |
| `glossary` | Glossary and terminology filenames | A consistency resource is available | That terms are applied consistently |

### Evidence questions

After reviewing the sweep, select only the questions that close important evidence gaps. Ask no more than five in one audit.

- When did a leader last mention plain language to the wider organisation, and how?
- Who owns plain language, and what time or budget supports that responsibility?
- What training has run recently, for whom, and with what attendance record?
- How have representative readers used or tested important documents, and what happened to their feedback?
- How can a reader report confusing content, and who responds?
- Can an important public document ship without a clarity review or sign-off? What prevents that?

Record a criterion as demonstrated only with a specific artefact, date, named person, or example. An unverified affirmative answer remains not demonstrated for this local score.

## Local maturity criteria

Each dimension progresses only when the criteria below it are demonstrated. These are local assessment criteria, maintained in `scripts/lib/types.ts`. Level 0 means no foundation criterion has been demonstrated; Levels 1–4 correspond to the successive columns.

| Dimension | Level 1: foundation | Level 2: active use | Level 3: systematic practice | Level 4: sustained improvement |
|---|---|---|---|---|
| Governance | `policy-documented` — written policy | `owner-accountable` — named owner | `resourced-mandated` — time and budget | `executive-review-cycle` — scheduled leadership review |
| Capability | `style-guide-available` — reachable guide | `training-delivered` — training ran | `competence-maintained` — refreshers and onboarding | `roles-embedded` — duties in roles |
| Process | `review-step-exists` — defined review | `checks-in-workflow` — checks run | `signoff-gates` — priority release gate | `all-document-types-covered` — coverage evidence |
| Measurement | `corpus-baseline-taken` — usable baseline | `regular-sampling` — repeated audits | `user-testing` — reader testing | `metrics-drive-decisions` — evidence changes practice |
| Culture | `leadership-aware` — leaders know | `leadership-champions` — leaders promote | `feedback-loops` — reader feedback acted on | `improvement-cycles` — learning updates practice |

## Examples

A glossary in a repository supports a finding that a glossary exists.
Consistent use requires further evidence, such as reviewed documents that
use its terms. Record the second finding as unverified until examined.

## Sources

The [scoring model](../scripts/lib/types.ts) defines the local criteria.
Use [the scoring implementation](../scripts/score-maturity.ts) to check
how the overall level is calculated. See [source limits](sources.md#scope).

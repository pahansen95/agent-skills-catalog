---
name: example-skill
description: >-
  [State what the skill does and when to use it.]
metadata:
  version: "0.1.0"
---

# [Skill title]

[State the outcome or property this skill establishes or preserves.]

<!-- Replace example-skill with the directory name. Remove these comments,
unused sections and prompts. Keep purpose, scope, specification and conformance. -->

## Scope

- Apply when [observable condition].
- Exclude [similar case] because [distinguishing condition].
- Responsibility ends at [boundary].

<!-- State any explicit activation or stop condition separately from task fit. -->

## Requirements

<!-- Optional. Distinguish prerequisites from resources needed only on a branch. -->

[Identify each input or capability, when it is needed, how to check for it,
and the fallback or stopping condition if it is missing.]

## Definitions

<!-- Optional. Define only distinctions that affect a decision. -->

[Term] means [definition]. Distinguish it from [nearby concept] by [test].

## Specification

<!-- Repeat or combine the patterns you need. Use domain headings.
A rule can apply inside another workflow without defining its own workflow. -->

### [Principle or rule]

When [condition], [required action or constraint]. Determine [relevant fact]
by [method]. If [exception or competing objective], [resolution].
Check [observable property] before [decision].

### [Framework]

Classify [subject] using [observable distinctions]. For each category,
[explain how the classification changes the action]. When evidence is
ambiguous, [how to handle uncertainty].

### [Procedure or workflow]

1. Begin when [preconditions]. Establish [initial state].
2. [Perform an operation]. Inspect [result] to choose [next step].
3. If [failure or exception], [recover, repeat or stop]. Resume when [condition].
4. Finish when [exit condition]. Pass [result and relevant state] to [recipient].

## Configuration

<!-- Optional. Include only choices the caller or agent can actually make. -->

| Setting | Default | When and how to change it | What must remain true |
|---|---|---|---|
| [Setting] | [Value] | [Condition and alternatives] | [Invariant] |

## Composition

<!-- Optional. Define how this skill participates in other work. -->

[At which decision does this skill apply? What inputs does it receive?
What does it return or constrain? Which guarantees must a replacement
preserve? Resolve overlaps or conflicts with other components.]

## Conformance

<!-- Repeat for each material requirement. The result itself may suffice as evidence. -->

- **Criterion** — [What must be true?]
- **Verification** — [What should a reviewer inspect or compare, and how?]
- **Evidence** — [Which observable result or retained record demonstrates it?]
- **Failure** — [What must be corrected, repeated or reported if the check
  fails or cannot be performed?]

## References

<!-- Optional. Link directly to each resource where it is needed or list it here. -->

[When condition holds], consult [relative path] to decide [specific question].

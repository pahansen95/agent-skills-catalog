# Skill authoring specification

A skill packages knowledge an agent can apply to make a decision, perform
work, or constrain how work proceeds. A reader should be able to tell when
the skill applies, what difference it makes, and how to check the result.

Use this specification for new and revised skills. **MUST** marks a
requirement, **SHOULD** a default with justified exceptions, and **MAY** an
option. These terms have the same meaning in a skill when used.

## Common structure

Every skill MUST address four concerns. Authors MAY combine headings or use
domain terms where they make the instructions easier to follow.

| Concern | What the agent needs to know |
|---|---|
| Purpose | What outcome or property should the skill produce or preserve? |
| Scope | What triggers application, what excludes it, and where does responsibility end? |
| Specification | Which decisions or actions does the skill govern? How does the agent apply them? |
| Conformance | What can a reviewer inspect, how should they check it, and what would fail the check? |

Separate applicability from activation. A task may fit the scope of an
investigation while the skill still requires an explicit request to begin.
State any such condition without depending on a particular command syntax.

## Specification components

Choose the components the task needs. Name each for the decision or operation
it governs. The following patterns can be combined or extended.

| Component | What to specify |
|---|---|
| Principle | The objective, the tradeoff it resolves, and how to choose between competing alternatives. |
| Rule | The triggering condition, required or prohibited action, exceptions, and a check. |
| Framework | The distinctions that matter, how to classify an instance, and how each classification changes the decision. |
| Procedure | Starting conditions, ordered actions, branches, failure handling, and the resulting state. |
| Workflow | Stages, dependencies, permitted transitions, conditions for repeating or stopping, and what carries forward. |
| Replaceable behavior | Inputs, expected output, guarantees, and how to select a default or substitute. |
| Criterion | The observable property, how to assess it, and the consequence of a failed or inconclusive check. |
| Template | When to use it, what fills each field, and how to handle missing or inapplicable information. |

Each binding instruction MUST explain how to apply it at the point where it
matters. State what changes when a condition is false or uncertain if the
answer affects the outcome. A rule can govern one choice inside another
skill's workflow without taking control of the workflow.

### Example of a rule

**Preserve technical distinctions.** When simplifying a term, compare the
proposed substitute with the original in context. If the substitute changes
which cases qualify, retain the term and explain it for unfamiliar readers.
If the distinction is uncertain, retain the term and flag the uncertainty.

For example, replacing “business days” with “days” can change a deadline.
Check a Friday start date against both wordings. The edited text must give
the same deadline under the same calendar assumptions.

### Example of composition

A drafting workflow sends a section and its intended audience to a review
step. A plain-language rule governs the wording. An evidence rule governs
the support for factual claims. If an edit changes a claim, recheck its
support before accepting the section. Repeat only the affected checks.
The workflow owns the decision to advance.

## Adaptation and dependencies

- Identify what MUST remain true across adaptations. For each setting, give
  its default, permitted alternatives, and the condition for changing it.
- Describe required capabilities independently of provider, model, tool
  name, or invocation syntax. Put host-specific examples in optional material.
  Declare actual runtime requirements for any scripts that need them.
- For each dependency, state when it is needed, what it supplies, and what
  to do if it is unavailable. Name a particular skill only when its specific
  guarantees matter. A substitute MUST preserve those guarantees.
- When combining components, specify which governs each decision. If two
  applicable requirements cannot both be met, identify the conflict and
  pause the affected decision unless the skill defines a resolution.

## Conformance and evidence

For each essential requirement, give a check that distinguishes a conforming
result from a plausible failure. Explain what to correct, when to retry,
and when to report an unresolved result. Distinguish an unperformed check
from a failed check.

Use the smallest evidence that lets someone review the work. Wording can
demonstrate that an exception survived an edit. A final report alone cannot
show whether a prediction preceded an observation. When order matters,
specify what to record at each step and where to retain it. Record relevant
decisions, observations and deviations without requiring a running narrative.

## Build or revise a skill

Start with the [template guide](skills/.template/README.md). Use the template
as the starting material, not just a checklist for the finished package.

- **New skill:** Copy only the contents of [topology/](skills/.template/topology/)
  into a new `skills/<name>/` directory. Specialize `SKILL.md` and `LICENSE`.
- **Rebuild:** Start from the same clean copy in a separate working directory
  named `<name>`. Preserve the existing package until the replacement passes
  [author review](#author-review). Carry forward applicable requirements,
  verified behavior, tests and rights notices.
- **Focused revision:** Compare the affected files with the current template
  and adapt them in place. Recheck the decisions, links and tests that depend
  on the change. Do not overwrite unrelated material with scaffold defaults.

For each new or rebuilt reference or procedure, copy the
[reference starter](skills/.template/topology/references/_reference.md) or
[procedure starter](skills/.template/topology/procedures/_procedure.md).
Follow the directory guides for assets, scripts and tests. Replace prompts
with operational guidance. Keep the four [common concerns](#common-structure),
but remove unused sections, starter files, author comments, directory guides
and empty directories from the finished copy. Leave the template intact.

## Packaging

Follow the [Agent Skills format](https://agentskills.io/specification) for packaging.
This catalog additionally requires a quoted `metadata.version` string.

- `SKILL.md` MUST have YAML frontmatter. Match `name` to the directory using
  1–64 lowercase letters or digits with single internal hyphens. In
  `description`, say what the skill does and when to use it in 1–1024 characters.
- Keep scope, essential constraints and routing decisions in `SKILL.md`.
  Link directly to supporting material using relative paths. Say when to
  consult each resource and what decision it informs.
- Add `references/` for background, `procedures/` for reusable operations,
  `assets/` for consumable templates, `scripts/` for executable implementations,
  and `tests/` for checks only as needed.
- Preserve applicable rights notices. When distributing a skill separately,
  include its source and applicable notice in a skill-local `LICENSE`.

## Supporting artifacts

Open with a descriptive title and **Use when** statement. Make the trigger
and the decision or outcome visible before the details. Use Markdown
headings that readers can locate independently. Keep linked headings stable
or update their callers. Frontmatter is unnecessary for supporting files.

| Artifact | Name it for | Reader should be able to |
|---|---|---|
| [Reference](skills/.template/topology/references/_reference.md) | A subject | Find the applicable distinction, its limits and the source of the guidance. |
| [Procedure](skills/.template/topology/procedures/_procedure.md) | An action | Establish the starting conditions, follow the steps, handle exceptions and verify the result. |

For a reference, prefer a situation/action/check table when decisions repeat.
Use topic headings for an inventory or glossary. For a procedure, state the
result up front, number dependent steps, and identify what permits progress
after an interruption. Link to the relevant reference at the decision point.

Adapt or omit sections that serve no purpose. Keep examples only when they
resolve ambiguity. Check that a reader can find a specific answer or resume
at a named step without reading unrelated sections.

## Artifact graph

Run `deno task validate-graph` from the catalog root, optionally with one
skill name and/or `--json`. The validator inspects files on disk, not just
committed paths. It skips the authoring scaffold, Git internals, dependency
directories and local caches (`.git`, `node_modules`, `.venv`, `.cache`,
`__pycache__`). Keep generated output outside the package.

Every file MUST belong to one of these groups:

| Group | Files | Required route |
|---|---|---|
| Runtime | `SKILL.md`, `procedures/`, `references/`, `scripts/`, `assets/` | Reachable from `SKILL.md` without passing through tests or metadata. Link every procedure and reference directly from `SKILL.md` as well. |
| Development | `tests/`, including fixtures | Reachable within `tests/` from `tests/README.md` or `tests/behaviour.md`. Link test programs and fixture files explicitly. |
| Package metadata | `LICENSE`, `THIRD_PARTY_NOTICES.md`, `deno.json`, `deno.lock`, `agents/openai.yaml` | No incoming edge required. References to these files must still resolve. |

Tests may import runtime code. That does not make it reachable at runtime.
A runtime link to a test is not an alternative development root.

### What counts as a route

- Use relative Markdown links or images, inline or reference-style, in `.md`
  files. Paths resolve from the containing file and must name files, not
  directories. Fragments must match GitHub-style heading IDs (including
  duplicate suffixes) or explicit HTML anchors. Use a local fragment for
  another section of the same file. External URLs do not connect files.
- Link scripts where the caller decides to use them. A command, code span,
  fenced example, bare filename or unused link definition creates no edge.
  In `.ts` files, static relative imports and re-exports, including type-only
  imports, connect files. Use exact filenames with extensions. Dynamic lookup
  and package imports do not provide local routes.
- In `SKILL.md` frontmatter a `license` value of `LICENSE`, a relative path
  beginning with `./` or `../`, or a filename ending in `.md` or `.txt`
  denotes a file. A license identifier such as `MIT` is not a path.
- Local edges MUST remain inside this package. Do not use absolute paths,
  symlinks or another skill's files. Non-Markdown, non-TypeScript resources
  are leaves. Link each one from its consumer.

A cycle is informative, not a failure. An unreachable cycle still fails for
each orphan. Validation checks structural discovery, not whether the agent
chooses the right resource. Evaluate that separately with behavioral cases.

Exit 0 means no graph violations; 1 reports violations; 2 indicates invalid
usage or an operational error. JSON includes the inventory, roots, edges,
cyclic groups and diagnostics for each skill. Fix the reported source or
supply the missing route, then rerun before accepting a package.

## Author review

1. Start with the description. Pick an applicable task and a similar task
   outside scope. Confirm that the entry point lets a reader distinguish them.
2. Walk the applicable case through the instructions. Identify the decision
   each component changes, the permitted adaptations and the expected evidence.
3. Change one material condition. Try a missing input, a conflicting rule,
   or a failed check. Confirm the agent can determine what to do next.
4. Give a reviewer the result and designated evidence. If they cannot
   distinguish success from the failure case, refine the criterion or evidence.
5. Check the packaged skill in isolation. Resolve links, validate metadata
   against the directory name, and exercise any supplied scripts or tests.
   Remove unused prompts, headings and author comments.

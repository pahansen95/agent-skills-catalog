# Distinguishing common blockers

**Use when** a diagnostic or observed result contradicts the request. Match
the affected resource and evidence, not just the wording of a message.

## Scope

Classify the earliest supported discrepancy in a Views v3 operation. Do not use a diagnostic as authorization to repair.

## Concepts

A blocked prerequisite can coexist with completed independent work. Compare intent, observed state, planned actions and executed results before deciding whether anything needs to be repeated.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Parse error or noncanonical input | Compare the named file under scoped and full checks. | Correct only authorized input. Report an unrelated blocker separately. |
| Missing or unexpected mount | Resolve prefix, mirror mode, child form and ancestors. | Check collision and actual target before changing the declaration. Never replace an occupant. |
| Omitted project | Compare explicit roots, shapes and ref-less usage across views. | Require agreement; another mount name cannot cure a policy conflict. |
| Unpopulated store | Check search volumes, identity, create path and bare HEAD. | Restore access or acquire through the proper owner. A suggested clone is not an executed action. |
| Default branch unresolved | Compare bare HEAD symref with local heads and hub default. | Require provisioning or authorized repair; do not guess `main`. |
| Orphaned or blocked worktree | Compare common directory, root checkout, registrations, locks and planned moves. | Require matching registration or authorized repair. Do not prune another store. |
| Dirty or wrong ref | Inspect branch, commit and status. | Preserve dirty pins and wrong attached branches. A clean detached tree can convert to tracking when the origin ref exists; review checkout effects. |
| Wrong or absent upstream | Distinguish URL, local remote-tracking ref and configured upstream. | The engine can correct a wrong upstream if the target exists. An absent target needs provisioning or authorized publication. |
| Surviving old link | Compare scoped and full previews. | Report pending cleanup until every full-scope effect is reviewed and authorized. |
| Partial execution | Compare planned, executed and residual steps with disk. | Keep successful work. Retry only after the blocker changes. |

## Constraints

A plan can be empty because the engine omitted a conflicted project. Verify both the diagnostics and the required resource.

## Examples

A registered checkout with no upstream is not evidence of a failed worktree add. Inspect `refs/remotes/origin/<branch>` before requesting another checkout.

## Sources

Views v3: `tool.v3/crates/engine/src/{derive,observe,fsm,plan,converge}.rs`.
The table describes decisions, not stable diagnostic strings.

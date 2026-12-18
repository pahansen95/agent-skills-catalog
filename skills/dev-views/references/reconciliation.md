# Reconciliation scope and outcomes

**Use when** deciding whether a preview, commit or apply can affect other work.

## Scope

Interpret the CLI and post-commit hook for the selected installation.

## Concepts

Views loads declarations from disk, derives shared policy, observes Git and
files, plans ordered effects, executes them and checks for residual drift
after a nonempty plan. It does not clone or fetch missing sources. A preview
is not a reservation: changes to disk or declarations invalidate it.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Syntax and formatting | Run `validate` and `fmt --check`. | Review warnings. Scoped checks do not certify every file. |
| Inventory | Use `status --json` for a full read. | Drift can coexist with exit 0. |
| Proposed effects | Read `plan --json`. | Check steps and degradations even at exit 0. |
| Preview | Use `apply --dry-run --json` with explicit scope. | Exit 2 means degradations. Success does not prove canonical formatting. |
| Execution | Use `apply --json` only within reviewed authority. | 0 converged, 2 partial, 1 failure. Inspect physical effects on every exit. |

## Constraints

Planning or applying without `--scope` defaults to full. `--scope view:NAME`
selects that view and reachable projects, not a single ref. A shared project
can bring other refs into scope. Scoped applies do not prune stray links,
undeclared view worktrees, stale workspace files or unclaimed worktrees.
Full runs can remove these, including clean registered worktrees under an
observed project that no declaration claims. This is not a global store
sweep. Dirty worktrees can block removal. Review ignored files separately.

A real apply and hook check canonical formatting across the declared plane.
The post-commit hook, when installed, skips `Views-Materialization: true`
commits. A single view declaration alone selects that view. Multiple views,
system changes, mixed commits or uncertain classification can trigger full
scope. Known non-config-only changes produce no reconciliation work. The
commit selects scope; the engine reads working files, not an isolated commit
snapshot. A successful commit is not evidence of a successful hook.

## Examples

Renaming a mount can create the new link under view scope and leave the old one behind. A full preview may propose its removal alongside unrelated releases. Approval of the rename alone does not authorize that full plan.

## Sources

Views v3: `tool.v3/crates/cli/src/main.rs` (`cmd_apply`, `scope_for_commit`,
`EngineConverge`), `engine/src/{scope,plan,converge,fsm}.rs` under the same crates root.

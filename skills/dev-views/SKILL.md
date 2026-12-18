---
name: dev-views
description: >-
  Inspect, propose and change Views v3 workspaces. Use to create, rename
  or retire a view; place, mount, move, repin or unmount a project; vendor
  a Git source; bootstrap a Dev Forge project; or diagnose drift. Stop at
  a proposal when asked. Editing source through a mount is project work.
license: LICENSE
compatibility: Views v3 declarations and Git. Reconciliation requires the local Views CLI. Acquisition and publication require access to the selected upstream or Dev Forge.
metadata:
  version: "2.0.0"
---

# Manage development workspaces with Views

Make the requested project available at the intended path and revision without
changing unrelated work. Distinguish what is declared, what is on disk and
what the user authorized.

## Scope

Apply to workspace composition, source availability and reconciliation.
Do not use a workspace request to change application code, develop the engine,
install dependencies, administer a daemon or migrate published history.

- **Explain or inspect:** answer from observed state. Do not build, edit,
  acquire, stage, commit or apply changes.
- **Propose:** give the minimal KDL change, before and after paths, rationale,
  Git state, affected consumers, prerequisites and checks. Label predictions
  separately from observed plans. Stop before any mutation.
- **Execute:** carry out the authorized stages without requesting permission
  twice. Respect edit-only, commit, push and other checkpoints. A mount alone
  does not authorize publication, destructive cleanup or a full apply.

## Requirements

Identify the target root, view, requested outcome and stopping point.
For a project resolve its identity, ref policy, requested placement and
existing consumers. For a write establish the owning repository, active
hooks, outstanding changes and exact effects first. If a missing fact affects
safety or the result, present the smallest unresolved choice.

Check the [installation](references/environment.md) before selecting commands.
Without a suitable existing CLI, inspect files only and identify what remains
unverified. Missing sources are prerequisites, not permission to fetch.

## Definitions

- A **view** has a root-owned declaration and its own orphan-branch worktree.
  A **mount** is an engine-managed link under that view’s `space/`.
- A **claim** is one declaration’s use of a project. Its **identity** names
  the source, not the mount path, remote alias or revision.
- A **pin** selects detached state. A **tracking claim** requests a moving
  branch. Effective policy depends on other claims, not just the edited file.
- **Drift** is a difference between desired and observed state. A
  **degradation** reports a condition that limits reconciliation. An empty
  list of planned actions alone does not rule out degradations.

## Specification

### Principles

Keep one source of intent for each decision. Change a declaration for
placement, not a generated link. Prefer an existing worktree when it meets
the request. Treat its state as shared until the other claims are known.

### Rules

1. Resolve the [owner](references/conceptual-model.md) before editing.
   Never hand-build `space/`, replace a handle or patch a generated workspace.
2. Compute the [resolved placement](references/declarations.md) and
   [shared policy](references/storage-and-identity.md) independently. Check
   all declarations of the identity, including other views and implicit refs.
3. Preserve [Git boundaries](references/git-boundaries.md), unrelated staging,
   dirty and ignored files, registrations, locks and history. Do not force Git,
   discard an occupant or amend a materialization commit to make a plan pass.
4. Preview the actual [scope](references/reconciliation.md), including hook
   effects. Review every mutation. Stop on unrelated effects or a changed
   prerequisite. Scope expansion is a separate decision, not a retry.

### Select the operation

Start with [inspection](procedures/inspect-workspace.md) only as far as needed.
Choose by the intended result, not by a command mentioned in the request.
Skip operations whose preconditions are already satisfied.

| Intended result | Procedure | Boundary |
|---|---|---|
| Design, add, move, rename, repin or remove a mount | [Compose a view](procedures/compose-view.md) | Keep the view’s identity. |
| Start a distinct domain of work | [Create a view](procedures/create-view.md) | Existing history calls for restoration instead. |
| Change the workspace name | [Rename a view](procedures/rename-view.md) | Preserve the branch history and registrations. |
| Withdraw a workspace | [Retire a view](procedures/retire-view.md) | Preserve project stores and the view branch. |
| Acquire a third-party source or update a moving branch | [Vendor a project](procedures/vendor-project.md) | Do not reacquire a verified local source. |
| Publish a new first-party repository | [Create a project](procedures/create-project.md) | Requires publication authority, not just a mount request. |
| Check, preview, record or apply intent | [Reconcile a view](procedures/reconcile-view.md) | Stop at the requested stage. |
| Explain a failed or partial result | [Diagnose drift](procedures/diagnose-drift.md) | Diagnosis alone is read-only. |

### Workflow

1. Establish the target, authority, current claims and physical state.
2. Compare the smallest change with those claims. For advice return the
   comparison now. For execution resolve only authorized prerequisites.
3. Follow the selected operation. Before recording or applying, validate and
   preview its effects. Reinspect if files, refs or registrations change.
4. Compare the result with the request. On interruption use the
   [blocker table](references/degradations.md) to locate the first unmet
   condition. Resume there only after the blocker changes.

## Configuration

| Choice | Starting point | Change when | Invariant |
|---|---|---|---|
| Placement | Existing local grouping | Stable names or multiple refs need explicit paths | No collision or traversal through another link |
| Store | Resolve declared rules across views | Authored explicit branches may require `root="repository"` | No conflicting root or shape |
| Revision | Verify the default for a ref-less project; prefer pins for releases | A moving branch is intended | Verify effective policy, not just the local flag |
| Execution | Explicit `view:NAME` for a single view | Approved effects require `full` | Never rely on the CLI’s implicit full scope |

## Composition

The caller supplies the requested stage and any commit or publication limits.
Follow local repository rules for recording changes. If an automatic hook or
peer would exceed those limits, stop before triggering it. Return the verified
checkout and revision to project work. A mount does not establish dependency
availability, build success or application correctness. No other skill or
report file is required.

## Conformance

| Criterion | Verification | Evidence | If unmet |
|---|---|---|---|
| Correct placement | Compare calculated path, link and physical checkout | Resolved target, common Git directory, HEAD and registration | Report the first mismatch; do not replace an occupant. |
| Correct revision | Compare intended commit, attachment, upstream and Vendor lock as applicable | Exact IDs and registry state | Distinguish wrong policy from stale content. |
| Safe removal or move | Check obsolete paths including dangling links and retained consumers | Absence at old paths and expected surviving tips | Report pending cleanup, not a completed removal. |
| Correct lifecycle | Compare branch history, worktree registration, handles and generated workspace | Birth, continuity or retained tip as requested | Preserve partial state for recovery. |
| Bounded execution | Compare actual effects and residual plan with authorized stages | Declared, recorded, published, applied and verified outcomes as applicable | Name skipped checks, remaining drift and next safe action. |

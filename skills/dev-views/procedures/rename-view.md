# Rename a view without losing history

**Use when** the entire view changes name. Moving a mount is not a view rename.

**Result** — The same history and project targets under the new name, with
old generated paths retired or explicitly reported as pending.

## Inputs and boundaries

Confirm the exact old and new names, preservation of history, authorized maintenance window and publication limits. Review [Git boundaries](../references/git-boundaries.md) and [hook scope](../references/reconciliation.md). A proposal stops before the branch move.

## Steps

### 1. Plan the transition

Read the local Views `.agent/notes/view-rename-runbook.md` and compare it
with the actual layout. This is a coordinated Git operation, not deletion
plus creation. Confirm old and new names, the old branch tip and worktree,
clean root and view indexes, local files including ignored state, and absent
new paths and branch. Check case-only collisions, locks, live users, external
references and peer publication policy. A local rename does not rename a hub
branch. If a published label must change, coordinate that separately first.

Record the old declaration, workspace, branch, registration and resolved
mounts. Identify baked names in view-owned files such as task scripts,
README and contributing guide. Exclude Git metadata, symlinks and `space/`.
Agree on a maintenance window, recovery and full-scope authority before
starting; the declaration rename can trigger full reconciliation. Stop if a
concurrent hook, peer or dirty checkout makes the sequence unsafe.

### 2. Move existing state

From outside the worktree, with verified names and unused destinations:

```sh
git -C "$root" branch -m "view/$old" "view/$new"
git -C "$root" worktree move "view/data/$old" "view/data/$new"
git -C "$root" worktree list --porcelain
git -C "$root/view/data/$new" rev-parse --git-dir --git-common-dir HEAD
```

Verify the same tip and correct registration before continuing. Git may
retain the administrative directory's birth name. Do not rename that
directory or rewrite a `.git` file to match a text substitution. If the
installed layout requires manual registration surgery, pause for an operator.

### 3. Transfer the declaration and verify

Rename the root declaration file without overwriting a destination. Update
its `view` argument and only the identified view-owned references. Keep
project identities and placements unchanged. Let the engine derive the new
workspace and prune the old one; do not hand-edit generated content. Check
that the full preview recognizes the moved branch rather than planning a new
birth. Review both Git scopes and hook effects before recording changes.
Follow [reconciliation](reconcile-view.md) for the new name and full cleanup.

Confirm the original tip remains an ancestor, new handles resolve, mounts
match the inventory and obsolete paths are absent. On interruption stop,
identify the last successful move and any subsequent commits. Reverse only
unpublished, authorized moves with unchanged state and free destinations;
otherwise present a recovery plan. Never delete an old branch to finish.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Destination collides or differs only in case | Stop rather than relying on filesystem case behavior. | A safe collision-free transition is agreed. |
| Branch move succeeded but worktree move did not | Inspect the renamed branch, saved tip and still-registered path. | The next move is safe and does not repeat an already completed step. |
| Preview proposes a new birth | Do not apply. Check branch, registration and name agreement. | The plan recognizes the existing history. |

## Result and verification

Return the saved and current tips, ancestry check, registration, new declaration and workspace, old-path checks and mount comparison. Report any unresolved peer or external references separately.

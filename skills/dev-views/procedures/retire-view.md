# Retire a view

**Use when** removing a workspace from active use, not when merely dropping
a project. Retirement keeps the view branch and project repositories.

**Result** — The declaration, view worktree and generated workspace are gone,
or the remaining cleanup is explicitly identified.

## Inputs and boundaries

Confirm retirement rather than unmounting. Identify the [view-owned files](../references/conceptual-model.md), branch tip, retention requirements and authority for the actual removal plan.

## Steps

### 1. Protect local state

Confirm the exact name and intended retention. Record the branch tip, paths,
mounts, shared claims and external consumers. Inspect from outside the view:

```sh
git -C "$root" worktree list --porcelain
git -C "$view" status --short --ignored
git -C "$view" rev-parse HEAD
```

Check ignored and untracked content for irreplaceable work, including local
agent state. Do not follow project links while inventorying view files. Stop
for unresolved work, locks, active users or an uncertain backup. A clean Git
status alone cannot establish that discarded files are disposable.

### 2. Withdraw the declaration

For an authorized retirement remove only the named declaration. Validate
the remaining plane and review a full dry run using [reconciliation](reconcile-view.md).
Check for additional worktree releases, including clean worktrees that have
lost their last claim on a still-referenced project. Do not include such
losses implicitly. A single-file commit can run a scoped hook that leaves
the undeclared view in place. Apply full scope only with authorization for
the reviewed effects. Otherwise report exactly which cleanup is pending.

### 3. Confirm retention

Verify the removed paths and registration are absent and `refs/heads/view/<name>`
still resolves to the saved tip. Confirm surviving consumers retain their
mounts. If blocked, preserve the branch and report the resource and condition;
never force removal, delete the branch or purge the store.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Ignored state is not accounted for | Pause before withdrawing the declaration. | Retention or safe disposal is confirmed. |
| Scoped hook leaves a worktree | Report it as pending; do not force Git removal. | The reviewed full plan is authorized. |
| Full plan releases another checkout | Identify its consumers, state and recovery requirements. | The release is excluded or independently authorized. |

## Result and verification

Return the retained branch tip and evidence for each removed or surviving path. Separate withdrawal of the declaration from actual retirement and distinguish project data from view-local data.

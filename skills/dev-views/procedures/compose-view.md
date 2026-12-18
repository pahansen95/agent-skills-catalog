# Compose a view

**Use when** designing, adding, moving, renaming, repinning or removing a
mount. For a change of view identity use [rename a view](rename-view.md).

**Result** — A placement proposal or verified mount change, with any pending
cleanup distinguished from successful additions.

## Inputs and boundaries

Identify the target view, requested stage, project identity, ref, intended path and paths that must remain stable. Consult [placement rules](../references/declarations.md) and [shared policy](../references/storage-and-identity.md). A proposal never changes the working tree.

## Steps

### 1. Choose the smallest change

[Inspect](inspect-workspace.md) the existing layout. Identify the work the
project supports, its identity, selected revision or branch, existing users
and desired path. Reuse a matching mount when possible. Prefer the local
pattern; use a subject group for related projects, mirrored identity for a
large upstream collection and explicit paths for stable user-facing names.

| Request | Declaration change | Preserve |
|---|---|---|
| Add | Put the project in the selected space; specify the effective store when defaults differ. | Existing claims and paths |
| Add another ref | Convert sugar to child refs if needed. Recompute both paths. | Original ref, mutability and resolved placement |
| Move or rename mount | Change `at` or its group, leaving mirrored placement if necessary. | Identity, ref, store and worktree |
| Repin | Select a verified new ref, not a reset of the old checkout. | Other users of the previous ref and any promised stable path |
| Remove | Remove only the selected claim. Remove an empty project wrapper rather than accidentally declaring a ref-less checkout. | Other refs, root space, repositories and history |

If a ref-less use must become explicit, resolve the actual default branch
and coordinate all affected declarations first. A new explicit ref can also
change the default storage root. Stop on unresolved conflicts.

### 2. Present or implement

For proposals return the minimal KDL change, calculated before/after paths,
why that grouping fits, affected shared state and checks. Stop there.
For execution verify source availability. Use [vendor acquisition](vendor-project.md)
or [project creation](create-project.md) only when requested or authorized;
otherwise identify the missing prerequisite. Do not acquire anything to unmount.

Edit the verified declaration target in place without replacing `.view.kdl`.
Keep existing unrelated content and the file's comment conventions. Follow
[reconciliation](reconcile-view.md) for the authorized stages.

For a Vendor pin, verify the lock separately. If the engine created a new
detached checkout without one and the Vendor operation is authorized, confirm
the exact commit and registration, then use `git -C "$bare" worktree lock "$dest"`
and verify the lock in the registry. Otherwise report the missing protection.
Do not change an existing shared checkout's lock as a side effect of mounting.

### 3. Check both ends

Verify each retained or new path as in inspection. For every obsolete path
check that neither a file nor a dangling link remains (`test ! -e "$old" &&
test ! -L "$old"`). A scoped run can leave the old link. Show the relevant
full preview before seeking any broader authorization. Do not unlink it by hand.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Another view tracks the requested pin | Explain the merged policy; propose a distinct immutable ref. | A verified independent ref or coordinated change is agreed. |
| New path would cross another link | Reject the layout, even when the final leaf is absent. | A nonoverlapping placement preserves the required paths. |
| Former link survives | Report incomplete cleanup and the effects of a full preview. | All additional effects are authorized or explicitly deferred. |

## Result and verification

Return the KDL change and before/after mapping for each affected claim. For execution compare the link and actual worktree with the expected ref, attachment, upstream or lock. Separate edit-only results from verified mounts.

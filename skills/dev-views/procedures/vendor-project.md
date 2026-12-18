# Vendor a Git source

**Use when** acquiring a third-party reference or updating an explicitly
moving Vendor branch. Skip acquisition when the required source is already
present and verified. A source mount is not an offline dependency closure.

**Result** — A verified Vendor worktree and, if requested, a verified mount.

## Inputs and boundaries

Verify source identity, upstream authority, release or branch intent and the effective root across all views. Confirm permission for network access and changes to shared Git state. Use the [Git safeguards](../references/git-boundaries.md) for an existing store.

## Steps

### 1. Establish provenance

Read the [storage rules](../references/storage-and-identity.md) and local
Vendor README. Resolve the requested version against the lockfile or release
record where relevant. Identify the approved URL, identity, tag, commit or
moving branch. Verify the upstream ref when network access is in scope:

```sh
git ls-remote "$url" "refs/tags/$ref" "refs/tags/$ref^{}" "refs/heads/$ref"
```

Use the peeled commit for an annotated tag. A branch and tag may share a
name. Choose the requested namespace explicitly; ask if intent is ambiguous.
Prefer an immutable release or full commit when no moving branch is required.
Do not promise an offline checkout from a partial clone without checking it.

### 2. Populate only missing state

Resolve `entry` from ordered roots, `bare="$entry/.bare"` and `dest="$entry/$ref"`.
Reject escaping paths, symlink ancestors, file collisions and other registrations.
Inspect existing origin, refs, worktrees and fetch configuration before reusing.
Only for an absent entry with acquisition authorized:

```sh
git clone --bare --filter=blob:none --no-tags --single-branch --depth 1 "$url" "$bare"
```

If a command fails, inspect partial state before retrying. Never clone over
an occupant. Select exactly one path below.

**Release pin.** For a missing tag fetch it explicitly; compare the resolved
commit with the selected upstream commit. Stop on a moved tag.

```sh
git -C "$bare" fetch --depth 1 origin "refs/tags/$ref:refs/tags/$ref"
git -C "$bare" rev-parse --verify "refs/tags/$ref^{commit}"
```

**Commit pin.** Use the selected full object ID as `oid`. If absent, fetch
that ID from the verified origin and confirm the object is a commit. If the
server refuses it, use a verified containing ref or report the missing object.

```sh
git -C "$bare" fetch --depth 1 origin "$oid"
git -C "$bare" rev-parse --verify "$oid^{commit}"
```

For either pin, verify the declared ref resolves uniquely to that same `oid`
in the store. If a tag and head collide, prefer the full commit as the KDL
ref and worktree name; use `at` for a friendly path. For a new pin only:

```sh
git -C "$bare" worktree add --detach --lock "$dest" "$oid"
```

**Moving branch.** Use a separate attached checkout. On a fresh bare with
no fetch mapping install the house mapping. Preserve existing mappings;
resolve incompatible ones before proceeding.

```sh
git -C "$bare" config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'
```

Fetch by explicit refspec, not ambiguous shorthand:

```sh
git -C "$bare" fetch --depth 1 origin "refs/heads/$ref:refs/remotes/origin/$ref"
```

For a fresh disposable clone only, after checking no local-only commits or
registration would be displaced, the Vendor convention handles an existing
clone-created branch with `-B`:

```sh
git -C "$bare" worktree add --track -B "$ref" "$dest" "origin/$ref"
```

For a reused store **do not reset**. With the local branch absent use
`worktree add --track -b` instead of `-B`. With an existing unoccupied branch
verify its tip against `refs/remotes/origin/$ref`. If the expected upstream
is missing and setting it is authorized, use
`git -C "$bare" branch --set-upstream-to="origin/$ref" "$ref"`.
Attach via `git -C "$bare" worktree add "$dest" "$ref"`. When a tag shares
the name, confirm `git -C "$dest" symbolic-ref HEAD` names `refs/heads/$ref`
before any update. Stop on ambiguity or an unexpected upstream.
For an authorized update of a clean attached checkout with verified ancestry,
use `git -C "$dest" merge --ff-only "refs/remotes/origin/$ref"`. Stop on
divergence, shallow-history uncertainty or any unexpected local commits.

### 3. Verify and expose

Inspect `git -C "$bare" worktree list --porcelain`, checkout status and HEAD.
Require the exact detached locked pin or attached unlocked branch with the
expected upstream and tip. Do not reinterpret an existing tracking tree as a
pin. For requested submodules verify parent gitlinks and approved URLs before
initializing only the needed paths; compare each checkout to its gitlink.
[Compose](compose-view.md) the verified ref if requested. Report unresolved
package-versus-source differences separately.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Earlier search volume unavailable | Do not duplicate the project in the create root. | The first eligible entry is known. |
| Tag moved or resolves ambiguously | Stop before changing an existing pin. Compare tag, peeled commit and branch separately. | The selected commit is unambiguous and authorized. |
| Tracking branch has local work or ancestry is uncertain | Preserve the checkout without resetting or detaching it. | The owner resolves the changes and a fast-forward is proven. |
| Partial acquisition | Inspect origin, refs and registration before retry. | Only missing, authorized effects remain. |

## Result and verification

Return the selected provenance, physical entry, resolved commit, attachment, lock or upstream and any requested mount. Report missing submodules or unavailable objects rather than claiming offline readiness.

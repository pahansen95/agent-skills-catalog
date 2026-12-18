# Bootstrap a Dev Forge project

**Use when** explicitly authorized to create and publish a new first-party
repository. Existing history needs a separate migration, not this procedure.

**Result** — A signed initial commit on the intended hub branch, local store
parity and, if requested, a working mount.

## Inputs and boundaries

Require explicit authority for the namespace, initial content, branch and publication destination. Keep the bootstrap path separate from the managed store. Observe [recording boundaries](../references/git-boundaries.md) before committing.

## Steps

### 1. Establish the publication boundary

Use the [local Forge references](../references/environment.md). Confirm the
namespace, repository name, branch (normally `trunk`), initial content and
view placement. Check hub help, repository listing, local store and candidate
mount for collisions. A failed connection is not evidence of an unused name.
Use only validated Forge names and Git branch names. The examples use the
default namespace and a fresh, empty bootstrap directory outside managed stores.

```sh
ssh dev.peterhansen.io help
ssh dev.peterhansen.io list
git check-ref-format --branch "$branch"
git init -b "$branch" "$bootstrap"
git -C "$bootstrap" remote add origin "ssh://dev.peterhansen.io/$project.git"
git -C "$bootstrap" config --get user.signingkey
```

The hub URL activates the local signing profile. If signing or trusted
verification is unavailable, stop before publication. Write only the agreed
content. Using the permitted commit mechanism, select only those files and
make a signed initial commit. Verify it before creating the remote.

### 2. Publish once

```sh
git -C "$bootstrap" verify-commit HEAD
git -C "$bootstrap" rev-parse HEAD
ssh dev.peterhansen.io create "$project" "$branch"
git -C "$bootstrap" push -u origin "refs/heads/$branch:refs/heads/$branch"
git -C "$bootstrap" ls-remote --symref origin HEAD "refs/heads/$branch"
```

Check each result before continuing. Verify symbolic HEAD and the exact
commit. On uncertainty, inspect the hub listing and remote refs before any
retry. Do not push to an unexpected existing repository, bypass signing,
force-push, delete a remote or rewrite history. Preserve the bootstrap copy
until the requested outcome is verified.

### 3. Confirm local availability

For the default namespace inspect the repository root's
`dev.peterhansen.io/<project>/.bare`. Check origin URL, bare HEAD, branch
and tracking ref against the published ID:

```sh
git -C "$bare" remote get-url origin
git -C "$bare" symbolic-ref HEAD
git -C "$bare" rev-parse --verify "refs/heads/$branch"
git -C "$bare" rev-parse --verify "refs/remotes/origin/$branch"
```

If absent, distinguish pending provisioning from a scan-only installation.
Report missing replication or request explicit recovery; avoid racing a
provisioning daemon. Do not fabricate tracking refs. Once ready, use
[composition](compose-view.md) with the verified default or explicit
repository branch. Verify `wt/<branch>`, upstream and published HEAD. Report
hub publication, store availability and mounting as separate outcomes.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Existing repository or uncertain name | Do not initialize or push over existing history. | The identity is confirmed unused or the task changes to inspection. |
| Signature unavailable | Keep the local work and stop before remote creation. | The signed commit verifies under the intended trust policy. |
| Push outcome unknown | Inspect remote HEAD and the exact branch before retrying. | The published state is known and the next action is authorized. |
| Store not provisioned | Report publication and local availability separately. | The correct local refs and origin are present. |

## Result and verification

Return the verified commit ID, published branch, observed store state and mount status. Identify the bootstrap location if still needed for recovery. A successful push alone is not completion of a mount request.

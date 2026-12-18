---
name: dev-views
description: Add, move, repin, or remove Views mounts, vendor third-party Git projects, and create Dev Forge repositories for mounting in a view.
metadata:
  version: "1.0.0"
---

# Views project workflows

Start with the intended view and the project's pure identity, such as
`github.com/owner/project` or `dev.peterhansen.io/project`. Keep the identity,
Git ref, and mount location separate. Read the view's contributing guide and
the Views README at `/Volumes/Dev/Views/README.md`.
For a proposal, inspect the relevant declarations, local store and upstream
refs, then present the intended changes. When asked to await feedback, stop
before editing declarations, importing source, or creating a Forge repository.

## Manipulate a view mount

Edit `.view.kdl` from the intended view. It links to
`view/cfg.d/<view>.kdl` in the Views root repository. `space/` is generated
from the declaration. To unmount, remove the entry. To move, change its
enclosing space or `at=`. A scoped view apply leaves the backing repository and its worktrees in place.

```kdl
space "apps" {
  project "dev.peterhansen.io/example"
}
space "vendor" mirror-identity=#true {
  project "github.com/owner/project" ref="v1.2.3"
}
```

A first-party entry without a ref follows the store's default branch.
A pinned third-party entry carries its ref separately. Within a
`mirror-identity=#true` space, the identity sets the mount path. Use
`at=` in a regular space to override the default mount name.

Inspect the Views root index and the declaration's unstaged diff before
editing. Keep existing edits intact. Whole-file staging via `just declare`
includes existing changes in that file. To commit only the requested entry
from a shared hunk, generate a patch against the indexed version and apply
it with `git apply --cached`. Review the staged diff before committing.

```sh
# From the Views root
views fmt --check --scope "view:$view_name"
views apply --dry-run --json --scope "view:$view_name"
```

Review the plan before committing or applying. A dry run may exit 2 and still
return a valid plan with degradations. Read both the steps and degradations.
Keep unrelated mutations outside the authorized scope. Use the scoped
formatter if needed, and inspect its diff for formatting churn. Commit the
declaration in the Views root. The installed post-commit hook can converge
the view. If needed, run `just apply` from the view or
`views apply --scope "view:$view_name"` from the Views root. Verify that the
mount resolves to the intended worktree and revision. After unmounting,
verify the generated link is gone.

## Vendor a third-party Git project

Read `/Volumes/Dev/Vendor/README.md`. The canonical layout is
`/Volumes/Dev/Vendor/<identity>/.bare` plus a sibling worktree named for each
ref. Reuse an existing bare store and verified pin. Prefer a release tag
with a verified commit or an explicit full commit ID. When matching a
dependency, inspect the project's lockfile and confirm its version against
upstream refs or package provenance.

```sh
# For an absent bare store
mkdir -p "$vendor_entry"
git clone --bare --filter=blob:none --no-tags --single-branch --depth 1 "$upstream_url" "$vendor_entry/.bare"

# For a release tag
git -C "$vendor_entry/.bare" fetch --depth 1 origin tag "$pin"
git -C "$vendor_entry/.bare" worktree add --detach --lock "$vendor_entry/$pin" "refs/tags/$pin"

# For a commit ID, use this pair instead
git -C "$vendor_entry/.bare" fetch --depth 1 origin "$pin"
git -C "$vendor_entry/.bare" worktree add --detach --lock "$vendor_entry/$pin" FETCH_HEAD
```

Verify the expected commit, detached HEAD, lock and clean status. If the
requested source needs submodules, initialize the needed paths and verify
their commits against the parent tree. For an explicitly requested moving
branch, follow the Vendor README's remote-tracking refspec and use an
attached, unlocked worktree. Leave any existing tracking worktree in place
when adding a separate pin.

Declare the verified source in the view. A Git source mount provides source
for inspection. For an offline build, resolve the build's full dependency
set and check any differences between the published package and its Git
checkout.

## Create a Dev Forge project

Read the migration guide at
`/Volumes/Dev/Views/view/data/dev-tools/space/dev-forge/trunk/forge-peer/docs/git-project-migration.md`
for the SSH and signing setup. Choose the repository name, default branch
(usually `trunk`), initial content and destination in the view. Check
`ssh dev.peterhansen.io help` before creating the repository.

```sh
git init -b trunk "$bootstrap_dir"
git -C "$bootstrap_dir" remote add origin "ssh://dev.peterhansen.io/$project_name.git"
git -C "$bootstrap_dir" config --get user.signingkey
# Write and explicitly stage the agreed initial content in the temporary checkout.
git -C "$bootstrap_dir" commit -S -m "$initial_message"
ssh dev.peterhansen.io create "$project_name" trunk
git -C "$bootstrap_dir" push -u origin trunk
git -C "$bootstrap_dir" ls-remote --symref origin HEAD refs/heads/trunk
```

The origin URL activates the local signing profile. Verify that signing is
configured before the first commit. If a create or push returns an uncertain
result, inspect Forge or the remote refs before retrying.

Confirm the pushed commit appears at `refs/heads/trunk` in
`/Volumes/Dev/Repository/dev.peterhansen.io/<name>/.bare`. The sync daemon
populates the store. If replication stalls, check that path before following
the Views README's bare-clone recovery. Declare the project only after the
branch is present. Let Views allocate `wt/trunk` and verify the mounted
worktree tracks `origin/trunk` at the pushed commit.

# Inspect the workspace

**Use when** identifying a view, project or revision before answering or acting.
Stop when the question is settled. Inspection alone changes nothing.

**Result** — The intended state, observed state and any missing decision.

## Inputs and boundaries

Identify the question, target name and known Views root. Check [which repository owns the answer](../references/conceptual-model.md). Stay read-only, including when the launcher normally builds the CLI.

## Steps

### 1. Establish context

Use the [installation guide](../references/environment.md). Set `root` and
the `views` function there. Set `name` to the target view, not necessarily
where the shell started. For read-only Git inspection use `export GIT_OPTIONAL_LOCKS=0`
in a dedicated shell to avoid refreshing indexes. Verify the handle before editing.

```sh
view="$root/view/data/$name"
cfg="$root/view/cfg.d/$name.kdl"
realpath "$view/.view.kdl"
git -C "$view" status --short --branch
git -C "$root" status --short --branch
```

If the view is absent, distinguish a new name from missing materialization
using declarations, registered worktrees and `refs/heads/view/<name>`.
If the handle points elsewhere, do not edit through it.

### 2. Resolve intent and claims

Read the actual KDL, including nested spaces. Search declarations for the
pure identity and inspect matching nodes in context. Include ref-less uses,
implicit paths and other views. Compare the [placement rules](../references/declarations.md)
and [effective storage policy](../references/storage-and-identity.md).

```sh
rg -n -F -g '*.kdl' -- "$identity" "$root/view/cfg.d"
```

Use the parsed plan to check conclusions; a text match can be a comment.
For a proposal, compare nearby project groupings, existing paths and likely
future refs. Prefer the least disruptive placement that fits the task.

### 3. Verify the physical target

For an existing bare store and mount, set `bare` and `mount` to their
resolved expected locations. For a checkout use the checkout's own Git
context instead. Skip nonexistent resources and record what is missing.

```sh
git -C "$bare" symbolic-ref HEAD
git -C "$bare" worktree list --porcelain
git -C "$bare" for-each-ref --format='%(refname) %(objectname) %(upstream)' refs/heads refs/tags refs/remotes
readlink "$mount"
realpath "$mount"
git -C "$mount" rev-parse --show-toplevel --path-format=absolute --git-common-dir HEAD
git -C "$mount" status --short --branch
```

Check both the link itself and its resolved destination. Compare HEAD with
the intended commit, branch attachment, upstream and registration. A Git
command that found an enclosing repository does not verify a mount. For a
missing or broken link, describe the discrepancy without attempting repairs.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Handle missing or unexpected | Compare the declaration, orphan branch and worktree registration independently. | The target is identified or the discrepancy can be reported. |
| CLI unavailable or stale | Use existing declarations and local Git evidence. | Return a qualified answer or obtain a suitable CLI for the requested stage. |
| Mount resolves to an ancestor repository | Check the symlink and expected Git common directory. | The physical project is confirmed. |

## Result and verification

Return the relevant claims, calculated path, actual target, branch or commit and unresolved differences. Report unavailable observations as unknown, not absent. Stop here for an inspection request.

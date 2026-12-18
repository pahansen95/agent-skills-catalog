# Git boundaries and recording changes

**Use when** an operation could change a working tree, index, branch or remote.

## Scope

Use the owning repository’s rules even when a single request spans several repositories.

## Concepts

Identify the repository before writing. The root declaration normally belongs
to `trunk`; the view's own files belong to `view/<name>`; each project has
its own refs. A Git common directory may itself be bare. Do not assume `.git`
is a directory. Use the actual checkout for worktree operations.

```sh
git -C "$repo" rev-parse --show-toplevel --git-common-dir
git -C "$repo" status --short --branch
git -C "$repo" diff --cached
git -C "$repo" diff -- "$file"
git -C "$repo" worktree list --porcelain
```

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Unrelated staged changes | Use the authorized selective recording mechanism. | Inspect the exact proposed commit, including mixed files. |
| Unstaged declarations | Consider what the hook will read from disk. | Confirm the actual preview does not include unauthorized effects. |
| Local-only request | Check post-commit hooks and publication peers. | Stop before committing if a peer would publish. |

## Constraints

Check the effective hook configuration and local workflow before recording.
A local commit may trigger convergence or automatic publication by a peer.
If that would violate a local-only request, stop before committing.

- Inspect both index and working copy. Preserve unrelated hunks and staged
  work. Use the host's selective commit mechanism when required. Otherwise
  isolate authorized changes and review the exact proposed commit; do not
  use whole-file staging for mixed changes or commit unrelated index entries.
- A partial commit does not isolate unstaged declarations from the hook.
  If they would cause unapproved effects, pause before triggering it.
- Never amend a materialization commit, rewrite published history, change
  remotes or discard local work to make a check pass. Identify the actual
  push target separately from source identity and tracking upstream.

## Examples

A clean project index does not tell you whether the root has a staged `system.kdl`. Inspect the root before using a declaration wrapper.

## Sources

Views v3: Views `CONTRIBUTING.md`, `view/template/Justfile`, and the target
view's task definitions. Wrappers can format broadly and commit the whole index.

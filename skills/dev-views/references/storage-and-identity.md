# Identity, storage and shared worktrees

**Use when** selecting a store, deciding pin versus tracking or checking who
else could be affected.

## Scope

These rules resolve a project across the entire declaration set before any view-specific execution.

## Concepts

Identity is `host/path/to/project`, not the mount name, remote alias or ref.
Read all entries for that exact identity. The engine groups them before
narrowing execution to a view.

Read the selected root's `search` paths in order. The first existing identity
entry matters, including a foreign occupant. Use `create` only when absent;
do not shadow a disconnected volume with a second copy. For entry `E`:

- Bare object store: `E/.bare`. Vendor worktrees: `E/<ref>`. Other bare
  roots: `E/wt/<ref>`. Retain slashes, checking for path conflicts.
- `shape="checkout"` is an exceptional direct checkout at `E`. Do not
  request per-ref worktrees there or silently convert its layout.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| No explicit refs anywhere | Expect a bare `repository` store by default. | Resolve the tracked branch from the bare HEAD symref. |
| Explicit refs | Expect a bare `vendor` store by default. | A ref is pinned unless any declaration tracks that same ref. |
| Explicit `root` or `shape` | Resolve each axis separately. Silence defers. | Conflicting explicit choices block that project. |
| Both ref-less and explicit claims | Stop before changing one claim in isolation. | Coordinate migration across all consumers or preserve the prior state. |

## Constraints

- A pin needs the intended commit and detached HEAD. Vendor policy also
  requires a worktree lock. The engine's detached add alone does not lock it.
  A lock protects registration, not file contents or ref immutability.
- Tracking needs the named attached branch and `origin/<branch>` upstream.
  A Vendor tracking checkout stays unlocked. An upstream setting alone does
  not establish freshness. Compare object IDs if currency matters.

## Examples

For example, use `root="repository"` for an authored GitHub project with
explicit branches. A host name alone does not establish ownership. Do not
change `system.kdl` to fix one project's placement.

A local `track=#false` does not isolate a pin from another view tracking the same ref. A verified, distinct commit ID can give the pin its own checkout.

## Sources

Views v3: `tool.v3/crates/engine/src/{derive,observe}.rs`,
`tool.v3/crates/effects/src/git.rs` and the local Vendor README.

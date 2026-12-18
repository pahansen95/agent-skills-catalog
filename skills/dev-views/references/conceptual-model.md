# Views and ownership

**Use when** deciding where a change belongs or whether it creates a new workspace.

## Scope

Applies to the Views root, each orphan view worktree and the projects exposed through it.

## Concepts

A view groups projects around a task or domain of attention, not a storage
location. Prefer an existing view when the work belongs to its subject. A
new view gives the work its own composition and history, not private copies
of the projects. Two views can expose one dirty worktree under different names.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Composition changes | Edit `view/cfg.d/<name>.kdl` in the root. | The view’s `.view.kdl` resolves to that file. |
| Store selection changes for the installation | Review root `view/cfg.d/system.kdl` separately. | Verify ordered search paths, creation destination and namespace. |
| Local view documentation or tooling | Use `view/data/<name>`. | Check the top level and `view/<name>` branch. |
| Project code | Use the checkout reached through `space/`. | Check its physical path, Git common directory and HEAD. |
| Derived resources | Let the engine maintain `space/`, `.view.kdl`, `.local/bin/views` and `view/code-workspaces/<name>.code-workspace`. | Compare each handle or workspace with its expected destination. |

## Constraints

The template is copied once at birth. Updating it does not update existing
views. The engine records birth on the view branch and generated workspace
changes on the root branch. The links are untracked. Recreating a declaration
under a different name does not transfer history.

## Examples

Moving a mount changes one view’s declaration. Editing a file reached through that mount changes the project for every consumer of the same checkout.

## Sources

Views v3: Views root `README.md` (purpose), `tool.v3/docs/design/08-view-lifecycle.md`
(lifecycle), `tool.v3/crates/engine/src/derive.rs` (derived paths).

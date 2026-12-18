# Create a view

**Use when** the user wants a separate workspace with independent meta-history.
For another project in the same domain use [composition](compose-view.md).

**Result** — A new declaration and, when applied, a usable orphan worktree.

## Inputs and boundaries

Require a distinct domain, valid unused name and agreed composition. Identify the [installation](../references/environment.md) and inspect the template without copying anything into `view/data`.

## Steps

### 1. Reserve the identity

Confirm the domain, description, name and initial composition. Use local
naming conventions. Check for collisions including case variants in
`view/cfg.d`, `view/data`, `view/code-workspaces`, worktree registrations
and branch names. Inspect `view/template` for what birth will copy.

```sh
git -C "$root" check-ref-format --branch "view/$name"
git -C "$root" worktree list --porcelain
git -C "$root" branch --list "view/$name"
```

A surviving branch is prior history, not an invitation to create a second
root. If restoration is intended, verify its tip and registration and plan
reattachment separately. Never use orphan creation to recover history.

### 2. Declare and materialize

Create only `view/cfg.d/<name>.kdl` in the root. For example:

```kdl
view "parser-study" description="Compare parser implementations" {
  space {}
}
```

Use the agreed initial projects if any. [Reconcile](reconcile-view.md) the
new name. Expect creation of the orphan worktree, template birth commit,
handles and generated workspace. Do not pre-create the worktree directory.

### 3. Verify birth

Verify the registered path, branch `view/<name>`, its own root commit,
substituted template content, resolved declaration and CLI handles, workspace
folder and requested mounts. A failed birth can leave a partial registration;
inspect it before resuming. Do not overwrite view-owned files with a fresh copy.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Branch exists without a worktree | Treat the name as historical, not free. | Restoration is separately planned or a distinct unused name is chosen. |
| Birth stops after registration | Inventory the registered path, tip and generated handles. | The next plan preserves existing content and does not recreate history. |

## Result and verification

Return the declaration, branch and registration, template birth outcome and verified handles. Distinguish a proposed declaration from a created view.

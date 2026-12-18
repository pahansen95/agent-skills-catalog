# Local installation and sources of truth

**Use when** locating commands, stores or services. These are installation
examples, not assumptions about every machine.

## Scope

Local examples describe the dev-tools installation. Confirm paths and active versions before relying on them.

## Concepts

From the intended view, resolve `.view.kdl` and verify the resulting
`view/cfg.d/<name>.kdl` under the selected root. For a new or broken view,
start from the known Views checkout. Use absolute paths; the snippets use
POSIX shell variables set from inspected values, not untrusted shell text.

```sh
root=/Volumes/Dev/Views
views() { "$root/.local/bin/views" --root "$root" "$@"; }
```

Inspect the launcher before invoking it, even for help. Here `.local/bin/views`
runs a Cargo build first and can fall back to a stale binary with a warning.
For strictly read-only work, skip the wrapper above. If available, use the
existing binary for read commands and disclose any uncertainty about freshness:

```sh
views() { "$root/tool/target/debug/views" --root "$root" "$@"; }
```

Check the selected command's help for the operation. If it differs from
source or reports a stale build, resolve the mismatch before writing. Without
the CLI, review files only; do not simulate a successful apply.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Strictly read-only request | Inspect wrappers first and prefer an existing binary. | No build step or incidental mutation. |
| Unknown store | Consult ordered roots and confirm the volume is online. | Identify the first existing entry before proposing creation. |
| Published but absent locally | Distinguish peer provisioning from a scan-only service. | Verify bare HEAD, local branch and remote-tracking ref directly. |

## Constraints

The Forge event daemon can provision admitted repositories (`forge-peer/src/run.rs`,
`provision_if_needed`). The older scan job expects existing clones. Deployment
may pin a different build. Verify the actual bare and refs; neither a
successful push nor a timer proves local availability. Do not reconfigure a
service to complete a mount. `origin` can be the hub even for GitHub identities.

## Examples

The same identity may use GitHub as its source and Dev Forge as its publication target. A remote called `origin` is not evidence of either role.

## Sources

Views v3 and local project references. Verify the deployed revision against these sources.

| Question | Where to check |
|---|---|
| Local conventions and wrappers | Target view's contributing guide, `deno.json` and referenced tasks or `Justfile`. `dev-tools` uses `deno task view-apply`; `game-dev` defines `just apply`; the template defines `just view-apply`. Inspect recipes before use. |
| Storage | `view/cfg.d/system.kdl`: repository `/Volumes/Dev/Repository`; vendor searches `/Volumes/ExternData/Vendor` then `/Volumes/Dev/Vendor`, creates under the latter on this installation. |
| Engine behavior | `tool` resolves to `tool.v3` here. Consult `crates/config`, `engine`, `effects`, `cli` and their tests when older README examples disagree. |
| Vendor policy | `/Volumes/Dev/Vendor/README.md`; its reset and force-removal examples are not routine mount operations. |
| Forge | In `dev-tools/space/dev-forge`, consult `trunk/forge-peer/docs/git-project-migration.md` §§2–4, `trunk/forge-hub/src/cmd.rs` and `deploy/git-sync/README.md`. Locate equivalents by identity elsewhere. |

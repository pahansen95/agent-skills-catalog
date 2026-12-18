# Reconcile a view

**Use when** checking, recording or applying a declaration. Run only the
requested stages. Read-only checks never grant permission to format or apply.

**Result** — A reviewed plan or a verified result with residual drift identified.

## Inputs and boundaries

Confirm the target root, view, intended stage and authority for hook effects. For a retired name use the remaining declarations and explicit full preview, not a scoped apply against a missing file.

## Steps

### 1. Check the declared plane

Use the [CLI setup](../references/environment.md). For a present single-view
file start with the commands below. For retirement validate the remaining
plane instead. Inspect diagnostics even on success.

```sh
scope="view:$name"
views validate --scope "$scope"
views fmt --check --scope "$scope"
```

If authorized formatting is needed, use `views fmt --scope "$scope"`, review
its diff for unrelated churn and repeat both checks. Do not reformat someone
else's work. Before real application or a triggering commit also check
`views validate` and `views fmt --check` across the full plane. Report
unrelated blockers separately; a read-only preview may still be informative.

### 2. Preview every affected scope

```sh
views apply --dry-run --json --scope "$scope"
```

Review moves, checkouts, upstream changes, generated commits, removals and
degradations. Compare with the intended paths, shared claims and pre-existing
drift. Read [scope and exit rules](../references/reconciliation.md). For
cleanup or a commit that could trigger full scope, also inspect:

```sh
views apply --dry-run --json --scope full
```

A preview is read-only. Do not proceed past unexplained effects. If the
scope includes unrelated mutations, isolate the change or stop and present
the affected resources. Do not treat full scope as a retry strategy.

### 3. Record and converge within authority

If recording was requested, follow [Git boundaries](../references/git-boundaries.md).
Review the exact files in the commit and likely hook scope **before** committing.
If the request stops at an edit, leave it uncommitted. If a hook already
converged, verify rather than assuming another apply is needed.

For an authorized real apply, recheck the plan if anything changed. Keep
`scope` at the reviewed value; change it to `full` only for an explicitly
approved full plan. Avoid broad wrappers whose effects differ from the preview.

```sh
views apply --json --scope "$scope"
```

### 4. Confirm the outcome

```sh
views plan --json --scope "$scope"
```

Inspect residual steps and degradations plus operation-specific filesystem
and Git checks. Separate unrelated findings from blockers. On failure or
partial completion, [diagnose drift](diagnose-drift.md) before retrying.
Report any completed writes even when the overall operation failed.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Scoped checks pass but another file fails canonical formatting | Report the full-plane gate; do not format unrelated files. | The global check passes before a real apply or triggering commit. |
| Plan changed after review | Stop and recompute the affected scope. | All current effects are understood and authorized. |
| Hook outcome unclear | Inspect current files, registrations and residual steps. | Only the remaining authorized effects require execution. |

## Result and verification

Return the exact scope and exit status, completed and residual actions, degradations and physical checks. A commit, a zero exit status and an empty scoped plan each establish different facts.

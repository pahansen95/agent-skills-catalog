# Diagnose drift

**Use when** observed state differs from a declaration or a command reports
warnings, partial progress or failure. Diagnosis alone is read-only.

**Result** — The earliest demonstrated mismatch, consequences and smallest
safe next action, or a precise statement of missing evidence.

## Inputs and boundaries

Use the failing invocation and the actual root. Read [scope and exit rules](../references/reconciliation.md) before interpreting output. Avoid the build wrapper for read-only diagnosis.

## Steps

### 1. Localize the mismatch

Capture the command, working root, scope, exit code and affected paths.
[Inspect](inspect-workspace.md) actual declarations and links. Compare
`views status --json` (full) with `views plan --json --scope "view:$name"`.
If loading fails, resolve the reported input or access issue before reasoning
about a plan. For suspected stale links compare a read-only full plan.

### 2. Trace the dependency

Work from the declaration to effective cross-view policy, store selection,
Git registration, ref and link. Compare planned effects with executed steps
and fresh observations. Use the [blocker table](../references/degradations.md).
For example, if checkout exists after failed tracking setup, inspect the
local origin ref before assuming checkout creation failed. Check hook scope
and formatting before blaming an absent hook.

### 3. Bound recovery

Name the resource, observation, interpretation and remaining uncertainty.
For review only, return the suggested correction and verification. If already
authorized, fix only the identified prerequisite and repeat the affected
[reconciliation checks](reconcile-view.md). Stop if the same condition
persists, an authority boundary changes or the evidence is inconclusive.
Never erase a worktree to suppress a diagnostic.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Loading stops before planning | Name the rejected input or missing access. | A valid plan becomes available; otherwise report the limit. |
| Effects partly completed | Verify each affected resource independently. | The failed prerequisite changes and the residual plan is reviewed. |
| Full preview shows unrelated changes | Describe them without executing. | Every relevant effect is authorized or safely isolated. |

## Result and verification

Return the first demonstrated difference, its evidence, affected paths, successful effects and smallest discriminating check. Separate a proposed repair from an executed and verified one.

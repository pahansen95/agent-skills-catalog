# Browser test case

**Use when** a check must be reproducible or repeated after a change.

Use inline or copy to the approved output directory, never into the installed
skill. Complete each field or mark it unknown with a reason. Omit secrets.

**Case and goal:** [stable ID, task and risk]

**Preconditions:** [build, sanitized route, engine/version, viewport, actor, data and initial state]

| Step | Action and input | Expected observable result and source | Actual result and locator |
|---|---|---|---|
| 1 | [operation] | [condition and deadline] | [observation or not run] |

**Control and retries:** [changed factor, original outcome and each rerun]

**Verdict:** [pass, fail, blocked, inconclusive or not run; reason]

**Cleanup:** [effects, reset result and remaining state]

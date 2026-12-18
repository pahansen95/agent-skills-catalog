# Diagnose a failure

**Use when** a session, action or verification fails. Skip speculative repair after an unexplained timeout.

**Result** — The earliest supported mismatch, recovery boundary and next distinguishing check.

## Inputs and boundaries

Keep the first failure, stage, target, engine, transport, timestamp and preconditions. Do not disclose session data. Diagnosis does not authorize infrastructure changes.

## Steps

### 1. Locate the failing layer

Use [failure classification](../references/failure-classification.md). If the
client cannot start, check package resolution before blaming the listener.
If the page is already usable, inspect the target, response status, locator
and timing before investigating the service.

### 2. Distinguish listener from browser health

For the [local service](../references/service-architecture.md), compare only
relevant authorized endpoints. Confirm the expected `wsEndpointPath`, not
just an HTTP success code.

```sh
service=/Volumes/Dev/Machines/localhost/Services/playwright-dev-server
curl -fsS --max-time 5 --unix-socket "$service/run/playwright-dev-server.sock" http://localhost/json
curl -fsS --max-time 5 http://127.0.0.1:4445/json
```

If unavailable, inspect the job with
`launchctl print gui/$(id -u)/io.peterhansen.playwright-dev-server` and only
relevant sanitized diagnostics under `$service/logs`. If live, run the
[probe](../scripts/smoke.ts) as described in [session setup](establish-session.md).
For a requested full comparison, from the server checkout use the deployed
settings, not development defaults. Bound the entire command externally.

```sh
PDS_SOCKET="$service/run/playwright-dev-server.sock" PDS_PORT=4445 PDS_HOST=127.0.0.1 PDS_WS_PATH=/ deno task health chromium firefox webkit
```

### 3. Compare and route

If one transport fails, inspect path and client support. If one engine fails,
compare its expected executable and OS-specific build. For product symptoms
compare a fresh case with a known control. Retry only after a meaningful
change and only if safe. Preserve the original failure.

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Missing executable or stalled protocol | Report build, stage and host to the operator; do not provision or restart. | The service owner restores capability. |
| Uncertain transaction | Inspect the resulting record without replay. | The effect is known or the task stops as inconclusive. |

## Result and verification

Return the observed mismatch, supporting comparison, remaining alternatives and owner of the next check. Mark blocked cases separately from product failures.

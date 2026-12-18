# Establish a browser session

**Use when** execution needs a browser. Skip for plan-only work.

**Result** — An identified session with explicit ownership and finite deadlines.

## Inputs and boundaries

Confirm the target, engine, permitted account and [isolation model](../references/browser-model.md). A borrowed tab stays under its owner’s control.

## Steps

### 1. Choose the interface

Use the authorized host interface for an existing tab. Otherwise check the
[service profile](../references/service-architecture.md) and prefer an existing
remote harness. For standalone Deno 2 use the [helper](../scripts/session.ts).
Its `withBrowser(engine, callback, transport)` returns the callback result or
propagates failure and closes its connection. Transport defaults to `unix`;
`tcp` selects the local relay. Use only the permissions needed by your task.

### 2. Confirm capability if uncertain

From any directory set `skill_root` to this package’s absolute path. Run the
[probe](../scripts/smoke.ts) only for required engines. The explicit config
and lock avoid ambient resolution. The first run needs a cached client or
approved package access. Broad permissions here are for this reviewed probe,
not untrusted code. It opens a blank page without application navigation.

```sh
deno run --config "$skill_root/deno.json" --lock "$skill_root/deno.lock" --frozen --allow-all "$skill_root/scripts/smoke.ts" webkit unix
```

Arguments are `chromium` (default), `firefox` or `webkit`, then `unix`
(default) or `tcp`. Exit 0 reports the version after evaluation and cleanup;
1 means failure or the 45-second deadline; 2 means invalid arguments.

### 3. Allocate only what the task needs

Use the following pattern in a caller-owned Deno program outside the package.
Substitute the absolute helper path and pass an approved HTTP URL as the first
argument. Replace the main landmark wait with the actual ready signal. Set
an overall process deadline in the runner in addition to these timeouts.

```ts
import { withBrowser } from "/absolute/path/to/playwright-service/scripts/session.ts";

await withBrowser("chromium", async (browser) => {
  const context = await browser.newContext();
  try {
    context.setDefaultTimeout(10_000);
    context.setDefaultNavigationTimeout(20_000);
    const page = await context.newPage();
    const response = await page.goto(Deno.args[0]);
    if (!response?.ok()) throw new Error(`Navigation: ${response?.status()}`);
    await page.getByRole("main").waitFor();
    console.log(await page.title());
  } finally {
    await context.close();
  }
});
```

## Exceptions

| Condition | Response | Resume when |
| --- | --- | --- |
| Requested tab unavailable | Report the access gap; do not open a replacement. | The intended target becomes accessible. |
| Probe fails | [Diagnose the failure](diagnose-failure.md) without changing the service. | The prerequisite is restored. |

## Result and verification

Check final origin, page identity and account before acting. Return the actual engine and constraints. Finish captures inside the callback; close owned contexts even on failure.

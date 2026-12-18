# Verify the Playwright service skill

**Use when** reviewing changes to the skill or qualifying an installed service.
Run [decision cases](behaviour.md) separately from [browser checks](journey.test.ts).
The former need no browser. The latter require the running shared service,
Deno 2 and the pinned client. They use a synthetic routed page and temporary
local evidence, not a real account, live application or local browser launch.

From the skill root, run the reviewed checks under an outer process deadline:

```sh
deno test --frozen --allow-all tests/journey.test.ts
```

The suite runs Chromium, Firefox and WebKit serially. Filter by engine name
with `--filter` for targeted qualification. A missing engine blocks that case;
do not install or skip it silently. Each case checks keyboard use, validation,
asynchronous success, persistence, context separation, an intentional layout
fault, screenshot and trace capture, and connection cleanup. When WebKit
moves focus from the input to the body on Tab, the test logs that result
and requires Option+Tab to reach the native button from the input instead.
It checks keyboard activation, not uniform Tab order. The final case
checks cleanup after a thrown callback. The screenshots are temporary; these
checks do not approve the appearance of any application.

The [synthetic fixture](fixtures/journey.ts) deliberately overflows a narrow
viewport by 160 CSS pixels. The suite checks that the fault is detected,
not that the fixture meets a reflow criterion. Its save uses local storage,
so it cannot establish backend persistence. For listener qualification run
the [smoke probe](../scripts/smoke.ts) once per requested engine and transport.

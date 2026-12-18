# Shared service architecture

**Use when** choosing a listener, client or engine. Do not use this profile to infer remote deployments.

## Scope

The local macOS job `io.peterhansen.playwright-dev-server` runs a compiled
server behind `bin/current`. The service project owns browser staging and
activation. The machine definition supplies listener settings. The supervisor
manages the job, not browser availability.

## Concepts

The default-mode PlaywrightServer launches a browser per ordinary connection.
The Unix listener and loopback relay share a gate of 16 connections in this
profile, not 16 per listener. Reuse a connection and run variants serially.
The local policy pins `playwright-core@1.62.1` exactly. Upstream compares
major/minor versions for recognizable clients.

## Decisions

| Situation | Action | Check |
| --- | --- | --- |
| Local Deno client | Prefer `ws+unix:///Volumes/Dev/Machines/localhost/Services/playwright-dev-server/run/playwright-dev-server.sock:/`. | Check the socket belongs to the intended service and has mode `0600`. |
| Unix transport unsupported | Use approved `ws://127.0.0.1:4445/`. | Do not expose this unauthenticated relay or confuse it with development port `4444`. |
| Project supplies `PLAYWRIGHT_WS` | Verify the destination before using the project harness. | The bundled helper uses explicit endpoints, not this override. |
| Version or OS changes | Compare the running release, manifest, browser store and client lock. | Probe every required engine before claiming availability. |

## Constraints

Use `browserType.connect`, not CDP. The public connect API is not an arbitrary
launch-options channel. Server filtering restricts executable paths and raw
arguments. Do not assume headed mode or the user's desktop profile. Never
restart the shared job, install a browser or bypass access policy to fix a test.

## Examples

On macOS 14 arm64 the pinned manifest selects WebKit 2251. On macOS 15
arm64 it selects 2336. The old directory alone did not satisfy the upgraded
host. After provisioning 2336, WebKit 26.5 passed both listeners. That local
observation is not a permanent guarantee or a Safari device test.

## Sources

Local profile: `dev-tools/space/playwright-dev-server` (`src/config.ts`,
`src/server.ts`, `src/relay.ts`, `tools/health.ts`), and the mac-studio
`Services/playwright-dev-server/user-service.plist`. Upstream v1.62.1:
[server](https://github.com/microsoft/playwright/blob/v1.62.1/packages/playwright-core/src/remote/playwrightServer.ts),
[manifest](https://github.com/microsoft/playwright/blob/v1.62.1/packages/playwright-core/browsers.json).

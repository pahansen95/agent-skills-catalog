# Run the plain-language tests

From the skill root, choose one test runner. Tests use the shared
`node:test` and `node:assert/strict` APIs. They read fixtures and create
temporary directories and links to check file handling.

| Runtime | Command |
|---|---|
| Node.js | `node --test tests/*.test.ts` |
| Deno | `deno test --no-config --allow-read --allow-write --allow-env=TMPDIR,TMP,TEMP tests/*.test.ts` |
| Bun | `bun test tests/*.test.ts` |

For end-to-end checks, follow the [audit procedure](../procedures/assess-organization.md)
using a temporary copy of `tests/fixtures/repo-level2`, the text in
`tests/fixtures/corpus` and the sample answers. When comparing runtimes,
ignore generated timestamps. Check that a second run appends to the history.

[Behavioural cases](behaviour.md) evaluate editorial decisions separately.

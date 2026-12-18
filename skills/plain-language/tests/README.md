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

## Cases and inputs

- [Corpus checks](audit-corpus.test.ts) compare [clean prose](fixtures/corpus/good-policy.md)
  with [long sentences](fixtures/corpus/long-sentences.md), [dense paragraphs](fixtures/corpus/dense-paragraphs.md),
  [legalese](fixtures/corpus/legalese-sample.md) and [deep headings](fixtures/corpus/headings-broken.md).
  [Fenced code](fixtures/corpus/code-fenced.md) must not count as prose.
- [Evidence checks](audit-evidence.test.ts) contrast [ordinary notes](fixtures/repo-level0/docs/notes.md)
  with a [policy](fixtures/repo-level2/docs/plain-language-policy.md),
  [review template](fixtures/repo-level2/.github/PULL_REQUEST_TEMPLATE.md),
  [workflow](fixtures/repo-level2/.github/workflows/text-lint.yml),
  [training](fixtures/repo-level2/training/introduction.md) and
  [glossary](fixtures/repo-level2/glossary.md).
- [Scoring checks](score-maturity.test.ts) cover progression and blocking criteria.
  [Report checks](generate-report.test.ts) cover snapshots and skipped scans.

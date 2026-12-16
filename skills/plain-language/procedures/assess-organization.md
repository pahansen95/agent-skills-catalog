# Assess an organisation’s plain-language practice

**Use when** the user requests an organisational audit. Skip for editorial
work or general advice about establishing a practice.

## Inputs and boundaries

Use the agreed scope, evidence sources and output directory. Ask only for
missing scope or a necessary expansion. Run the optional commands from the
project being assessed with Bun installed. Keep outputs outside the skill.
Preserve previous assessments before reusing filenames.

## Steps

### 1. Identify evidence

Set the installed path and find candidate records.

```sh
skill_root=/absolute/path/to/installed/plain-language
bun "$skill_root/scripts/audit-evidence.ts" . --json evidence.json
```

Inspect the actual records using the [evidence map](../references/organizational-implementation.md#evidence-map).
Record the scope, exclusions and unreadable locations. A filename alone
cannot demonstrate adoption.

### 2. Decide whether to scan prose

For an English corpus within scope, replace `docs` with the selected directory.

```sh
bun "$skill_root/scripts/audit-corpus.ts" docs --json findings.json
```

Inspect flagged passages. Flags alone cannot raise a maturity score. If
the corpus is unsuitable or outside scope, use an empty `findings.json`
containing `{"files":{},"totals":{}}`. Leave the baseline undemonstrated
and append `--corpus-skipped "reason"` to the report command.

### 3. Score demonstrated practices

Use the [evidence questions](../references/organizational-implementation.md#evidence-questions)
only to resolve material gaps. Copy the [sample](../assets/answers.sample.json)
to `answers.json` and replace all sample answers. Record a supporting source
for each positive answer and distinguish unknowns from confirmed gaps.

```sh
bun "$skill_root/scripts/score-maturity.ts" answers.json --json maturity.json
```

### 4. Produce the report

Check the inputs before generating a snapshot. Retain the history at a
stable location. Each successful run adds a snapshot.

```sh
bun "$skill_root/scripts/generate-report.ts" findings.json evidence.json maturity.json --state .plain-language-audit-state.json --out gap-report.md
```

## Exceptions

If a command fails, stop before consuming its output. Correct the input
or runtime and resume at the failed step. Check for an existing snapshot
before retrying report generation. Without Bun, use the [report template](../assets/gap-report-template.md)
for a qualitative review and disclose which automated checks were skipped.

## Result and verification

Complete the report with scope, evidence citations, quality observations,
excluded paths and unresolved gaps. Rank recommendations by reader impact
and effort. Identify owners only when supported. Check each score against
the [criteria](../references/organizational-implementation.md#local-maturity-criteria).
Compare trends only across equivalent scopes and methods.

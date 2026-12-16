# Assess an organisation’s plain-language practice

**Use when** the user requests an organisational audit. Skip for editorial
work or general advice about establishing a practice.

**Result** — A report of demonstrated practices, gaps and priorities, with a dated snapshot for automated assessments.

## Inputs and boundaries

- **Scope** — identify the agreed evidence sources and exclusions. Resolve missing scope before scanning.
- **Runtime** — run the optional commands from the assessed project with Bun installed. Without Bun, use the qualitative path below.
- **Outputs** — use the agreed destination outside the skill. Preserve previous reports before reusing filenames.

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

| Condition | Response | Resume when |
|---|---|---|
| No Bun runtime | Use the [report template](../assets/gap-report-template.md) for a qualitative review. Disclose skipped checks. | Return the qualitative report or start the automated steps when Bun is available. |
| Unsuitable corpus | Follow the skip branch in step 2. | The empty findings file and reason are ready for the report. |
| Command fails | Stop before consuming its output. Correct the input or runtime. | Retry the failed step after checking for partial output. |
| Report interrupted | Check the report and history for an existing snapshot. | Regenerate only if doing so will not duplicate a snapshot. Otherwise recover the report or flag the gap. |

## Result and verification

- **Return** the completed report with scope, evidence citations, quality observations, excluded paths and unresolved gaps. Rank actions by reader impact and effort. Name owners only when supported.
- **Verify** each score against the [criteria](../references/organizational-implementation.md#local-maturity-criteria). Check that a skipped scan is labelled and that the run produced only one new snapshot.
- **Compare** trends only across equivalent scopes and methods. Report the reason when comparison is unsupported.

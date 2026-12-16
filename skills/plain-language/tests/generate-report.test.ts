import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { auditCorpus } from "../scripts/audit-corpus.ts";
import { auditEvidence } from "../scripts/audit-evidence.ts";
import { generateReport } from "../scripts/generate-report.ts";
import { scoreMaturity } from "../scripts/score-maturity.ts";

const FIXTURES = fileURLToPath(new URL("./fixtures", import.meta.url));
const findings = auditCorpus(join(FIXTURES, "corpus"));
const evidence = auditEvidence(join(FIXTURES, "repo-level2"));
const answers = JSON.parse(readFileSync(new URL("../assets/answers.sample.json", import.meta.url), "utf8"));
const maturity = scoreMaturity(answers);
const NOW = "2026-08-11T14:00:00.000Z";

describe("generateReport", () => {
  test("the report contains every required section", () => {
    const { report } = generateReport({ findings, evidence, maturity, state: null, now: NOW });
    for (const heading of ["## Maturity", "## Evidence", "## Corpus findings", "## Limitations"]) {
      assert.ok(report.includes(heading));
    }
  });

  test("the report distinguishes local review flags from reader evidence", () => {
    const { report } = generateReport({ findings, evidence, maturity, state: null, now: NOW });
    assert.ok(report.includes("local criteria"));
    assert.ok(report.includes("cannot establish reader comprehension"));
    assert.ok(!report.toLowerCase().includes("certified"));
  });

  test("a first run creates state with one timestamped snapshot", () => {
    const { state } = generateReport({ findings, evidence, maturity, state: null, now: NOW });
    assert.equal(state.snapshots.length, 1);
    assert.equal(state.snapshots[0].timestamp, NOW);
    assert.equal(state.snapshots[0].totals["legalese"], 5);
  });

  test("records an intentionally skipped corpus review", () => {
    const emptyFindings = { files: {}, totals: {} };
    const { report } = generateReport({
      findings: emptyFindings,
      evidence,
      maturity,
      state: null,
      now: NOW,
      corpusSkippedReason: "The selected corpus is not English",
    });
    assert.ok(report.includes("Corpus review skipped: The selected corpus is not English."));
  });

  test("keeps a skipped corpus distinct from a later audited corpus in the trend", () => {
    const emptyFindings = { files: {}, totals: {} };
    const first = generateReport({
      findings: emptyFindings,
      evidence,
      maturity,
      state: null,
      now: NOW,
      corpusSkippedReason: "The selected corpus is not English",
    }).state;
    const { report, state } = generateReport({
      findings,
      evidence,
      maturity,
      state: first,
      now: "2026-11-01T09:00:00.000Z",
    });
    assert.equal(state.snapshots[0].corpusSkippedReason, "The selected corpus is not English");
    assert.equal(state.snapshots[1].corpusSkippedReason, undefined);
    assert.ok(report.includes(`| ${NOW} | 0 | Skipped |`));
    assert.ok(report.includes("| 2026-11-01T09:00:00.000Z | 0 | 12 |"));
  });

  test("a later run appends a snapshot without rewriting history", () => {
    const first = generateReport({ findings, evidence, maturity, state: null, now: NOW }).state;
    const LATER = "2026-11-01T09:00:00.000Z";
    const { state, report } = generateReport({ findings, evidence, maturity, state: first, now: LATER });
    assert.equal(state.snapshots.length, 2);
    assert.deepEqual(state.snapshots[0], first.snapshots[0]);
    assert.equal(state.snapshots[1].timestamp, LATER);
    assert.ok(report.includes("## Trend"));
  });
});

// Merge corpus findings, evidence, and maturity into the gap report, and
// append a snapshot to the audit state. State is append-only: history is
// never rewritten, so successive audits prove (or disprove) progress.

import { writeFileSync } from "node:fs";
import { exit } from "node:process";
import { args, option, readJson, writeJson } from "./lib/cli.ts";
import type { AuditState, Evidence, Findings, Maturity } from "./lib/types.ts";

export interface ReportInput {
  findings: Findings;
  evidence: Evidence;
  maturity: Maturity;
  state: AuditState | null;
  /** ISO 8601 timestamp for this audit, passed in so runs are reproducible. */
  now: string;
  /** Why corpus review was intentionally omitted, if it was. */
  corpusSkippedReason?: string;
}

export function generateReport(input: ReportInput): { report: string; state: AuditState } {
  const { findings, evidence, maturity, now } = input;
  const snapshots = input.state ? structuredClone(input.state.snapshots) : [];
  snapshots.push({
    timestamp: now,
    totals: structuredClone(findings.totals),
    overall: maturity.overall,
    corpusSkippedReason: input.corpusSkippedReason,
  });
  const state: AuditState = { snapshots };

  const lines: string[] = [];
  lines.push("# Plain Language Gap Analysis");
  lines.push("");
  lines.push(
    `> This assessment uses local criteria and provides no certification. Audit date: ${now}.`,
  );
  lines.push("");
  lines.push("## Maturity");
  lines.push("");
  lines.push("| Dimension | Level | Blocking criteria |");
  lines.push("|-----------|-------|-------------------|");
  for (const [dimension, result] of Object.entries(maturity.dimensions)) {
    lines.push(`| ${dimension} | ${result.level} | ${result.missing.join(", ") || "-"} |`);
  }
  lines.push("");
  lines.push(`Overall maturity (weakest dimension): **${maturity.overall}**.`);
  lines.push("");
  lines.push("## Evidence");
  lines.push("");
  lines.push("| Artefact category | Found | Paths |");
  lines.push("|-------------------|-------|-------|");
  for (const [category, artefact] of Object.entries(evidence.artefacts)) {
    lines.push(
      `| ${category} | ${artefact.found ? "found in scope" : "not found in scope"} | ${artefact.paths.join("<br>") || "-"} |`,
    );
  }
  lines.push("");
  lines.push("## Corpus findings");
  lines.push("");
  lines.push("| Check | Review flags |");
  lines.push("|-------|--------------|");
  for (const [rule, count] of Object.entries(findings.totals)) {
    lines.push(`| ${rule} | ${count} |`);
  }
  lines.push("");
  if (input.corpusSkippedReason) {
    lines.push(`Corpus review skipped: ${input.corpusSkippedReason}.`);
  } else {
    lines.push(
      "Corpus metrics are local, English-centric review flags for the Measurement dimension only. Text quality alone never raises a maturity level.",
    );
  }
  if (snapshots.length >= 2) {
    lines.push("");
    lines.push("## Trend");
    lines.push("");
    lines.push("| Audit date | Overall | Review flags |");
    lines.push("|------------|---------|--------------|");
    for (const snapshot of snapshots) {
      const flags = snapshot.corpusSkippedReason
        ? "Skipped"
        : Object.values(snapshot.totals).reduce((a, b) => a + b, 0);
      lines.push(`| ${snapshot.timestamp} | ${snapshot.overall} | ${flags} |`);
    }
  }
  lines.push("");
  lines.push("## Limitations");
  lines.push("");
  lines.push("- Review flags identify passages to inspect. They cannot establish reader comprehension.");
  lines.push("- The corpus flags are local, English-centric heuristics.");
  lines.push("- Scores are evidence-supported lower bounds: missing, unknown, or false answers mean not demonstrated in this audit, not that a practice is absent.");
  lines.push("- A human reviewer must validate this report before the organisation acts on it.");
  lines.push("");

  return { report: lines.join("\n"), state };
}

if (import.meta.main) {
  const [findingsPath, evidencePath, maturityPath] = args;
  if (!findingsPath || !evidencePath || !maturityPath) {
    console.error(
      "Usage: <runtime> generate-report.ts <findings.json> <evidence.json> <maturity.json> [--state <state.json>] [--out <report.md>] [--corpus-skipped <reason>]",
    );
    exit(2);
  }
  const statePath = option("--state");
  let priorState: AuditState | null = null;
  if (statePath) {
    try {
      priorState = readJson(statePath);
    } catch (error) {
      // Only an absent file starts a new history.
      if ((error as { code?: string }).code !== "ENOENT") throw error;
    }
  }
  const { report, state } = generateReport({
    findings: readJson(findingsPath),
    evidence: readJson(evidencePath),
    maturity: readJson(maturityPath),
    state: priorState,
    now: new Date().toISOString(),
    corpusSkippedReason: option("--corpus-skipped"),
  });
  if (statePath) writeJson(statePath, state);
  const output = option("--out");
  if (output) writeFileSync(output, report);
  else console.log(report);
}

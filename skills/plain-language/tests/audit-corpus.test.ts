import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditCorpus, listTextFiles } from "../scripts/audit-corpus.ts";

const FIXTURES = fileURLToPath(new URL("./fixtures", import.meta.url));
const CORPUS = join(FIXTURES, "corpus");

describe("listTextFiles", () => {
  test("returns absolute paths of text files, including nested ones, excluding other types", () => {
    const root = join(FIXTURES, "repo-level2");
    const files = listTextFiles(root);
    assert.equal(files.length, 4);
    assert.ok(files.includes(join(root, "docs", "plain-language-policy.md")));
    assert.equal(files.some((f) => f.endsWith(".yml")), false);
  });

  test("skips entries that cannot be inspected and reports each skip", () => {
    const root = mkdtempSync(join(tmpdir(), "plain-language-walk-"));
    try {
      writeFileSync(join(root, "good.md"), "A short sentence.\n");
      const target = join(root, "target-dir");
      mkdirSync(target);
      symlinkSync(target, join(root, "dangling"), "junction");
      rmSync(target, { recursive: true, force: true });
      const skipped: string[] = [];
      assert.deepEqual(listTextFiles(root, (path) => skipped.push(path)), [join(root, "good.md")]);
      assert.deepEqual(skipped, [join(root, "dangling")]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("throws on a missing or unreadable root instead of reporting an empty corpus", () => {
    assert.throws(() => listTextFiles(join(tmpdir(), "plain-language-no-such-root")));
  });
});

describe("auditCorpus skip reporting", () => {
  test("forwards walk skips to the caller so partial audits are visible", () => {
    const root = mkdtempSync(join(tmpdir(), "plain-language-audit-skip-"));
    try {
      writeFileSync(join(root, "good.md"), "A short sentence.\n");
      const target = join(root, "target-dir");
      mkdirSync(target);
      symlinkSync(target, join(root, "dangling"), "junction");
      rmSync(target, { recursive: true, force: true });
      const skipped: string[] = [];
      const findings = auditCorpus(root, (path) => skipped.push(path));
      assert.deepEqual(Object.keys(findings.files), ["good.md"]);
      assert.deepEqual(skipped, [join(root, "dangling")]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("auditCorpus", () => {
  const findings = auditCorpus(CORPUS);

  test("pins per-rule totals across the fixture corpus", () => {
    assert.equal(findings.totals["sentence-length"], 3);
    assert.equal(findings.totals["paragraph-length"], 2);
    assert.equal(findings.totals["legalese"], 5);
    assert.equal(findings.totals["heading-depth"], 2);
  });

  test("a proxy-clean file has zero violations", () => {
    assert.equal(findings.files["good-policy.md"].violations.length, 0);
  });

  test("long-sentences.md carries exactly the sentence-length violations", () => {
    const v = findings.files["long-sentences.md"].violations;
    assert.equal(v.filter((x) => x.rule === "sentence-length").length, 3);
    assert.equal(v.filter((x) => x.rule !== "sentence-length").length, 0);
  });

  test("fenced code is immune to every rule", () => {
    assert.equal(findings.files["code-fenced.md"].violations.length, 0);
  });

  test("legalese violations name the matched term", () => {
    const terms = findings.files["legalese-sample.md"].violations
      .filter((x) => x.rule === "legalese")
      .map((x) => x.detail);
    assert.equal(terms.filter((t) => t.includes("shall")).length, 3);
    assert.equal(terms.filter((t) => t.includes("hereby")).length, 1);
    assert.equal(terms.filter((t) => t.includes("hereinafter")).length, 1);
  });

  test("every violation cites a line number", () => {
    for (const file of Object.values(findings.files)) {
      for (const v of file.violations) {
        assert.ok(v.line > 0);
      }
    }
  });
});

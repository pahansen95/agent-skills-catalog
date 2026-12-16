import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { auditEvidence, CATEGORIES } from "../scripts/audit-evidence.ts";

const FIXTURES = fileURLToPath(new URL("./fixtures", import.meta.url));

describe("auditEvidence", () => {
  test("a bare repository has no artefacts in any category", () => {
    const evidence = auditEvidence(join(FIXTURES, "repo-level0"));
    for (const category of CATEGORIES) {
      assert.equal(evidence.artefacts[category].found, false);
      assert.equal(evidence.artefacts[category].paths.length, 0);
    }
  });

  test("an organised repository is detected across all five categories", () => {
    const evidence = auditEvidence(join(FIXTURES, "repo-level2"));
    for (const category of CATEGORIES) {
      assert.equal(evidence.artefacts[category].found, true);
    }
  });

  test("the policy artefact cites its path", () => {
    const evidence = auditEvidence(join(FIXTURES, "repo-level2"));
    const paths = evidence.artefacts["policy"].paths.map((p) => p.replaceAll("\\", "/"));
    assert.ok(paths.includes("docs/plain-language-policy.md"));
  });

  test("evidence records presence only, never content quality scores", () => {
    const evidence = auditEvidence(join(FIXTURES, "repo-level2"));
    for (const category of CATEGORIES) {
      assert.deepEqual(Object.keys(evidence.artefacts[category]).sort(), ["found", "paths"]);
    }
  });
});

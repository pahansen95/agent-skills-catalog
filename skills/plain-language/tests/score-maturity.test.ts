import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { scoreMaturity } from "../scripts/score-maturity.ts";

const answers = JSON.parse(readFileSync(new URL("../assets/answers.sample.json", import.meta.url), "utf8"));

describe("scoreMaturity", () => {
  const maturity = scoreMaturity(answers);

  test("pins the level of every dimension from the sample answers", () => {
    assert.equal(maturity.dimensions["governance"].level, 2);
    assert.equal(maturity.dimensions["capability"].level, 1);
    assert.equal(maturity.dimensions["process"].level, 2);
    assert.equal(maturity.dimensions["measurement"].level, 0);
    assert.equal(maturity.dimensions["culture"].level, 1);
  });

  test("overall maturity is the weakest dimension", () => {
    assert.equal(maturity.overall, 0);
  });

  test("each dimension lists the criteria blocking the next level", () => {
    assert.deepEqual(maturity.dimensions["governance"].missing, ["resourced-mandated"]);
    assert.deepEqual(maturity.dimensions["measurement"].missing, ["corpus-baseline-taken"]);
  });

  test("a level is never awarded past an unmet lower criterion", () => {
    const gapped = structuredClone(answers);
    gapped.dimensions["culture"]["leadership-aware"] = false;
    gapped.dimensions["culture"]["feedback-loops"] = true;
    assert.equal(scoreMaturity(gapped).dimensions["culture"].level, 0);
  });
});

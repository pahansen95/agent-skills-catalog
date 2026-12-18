import { deepStrictEqual as equal, throws } from "node:assert/strict";
import { dirname, join } from "node:path";
import { validateCatalog, validateSkill } from "./validate-graph.ts";

function fixture(files: Record<string, string>, check: (dir: string) => void) {
  const dir = Deno.makeTempDirSync();
  try {
    for (const [path, content] of Object.entries(files)) {
      const file = join(dir, path);
      Deno.mkdirSync(dirname(file), { recursive: true });
      Deno.writeTextFileSync(file, content);
    }
    check(dir);
  } finally {
    Deno.removeSync(dir, { recursive: true });
  }
}

Deno.test("Markdown, metadata, images, static imports and re-exports form valid routes", () => {
  fixture({
    "SKILL.md":
      "---\nlicense: LICENSE\n---\n[run][action] and ![picture](assets/a%20b.png)\n\n[action]: procedures/run.md#run-it-1",
    "LICENSE": "notice",
    "assets/a b.png": "image",
    "procedures/run.md":
      '# Run *it*!\n# Run it\n[tool](../scripts/main.ts)\n[local](#custom)\n\n<a name="custom"></a>',
    "scripts/main.ts":
      `import type { T } from './types.ts'; export { run } from './lib.ts'; import 'npm:other';`,
    "scripts/types.ts": "export type T = number;",
    "scripts/lib.ts": "export function run() {}",
    "agents/openai.yaml": "policy: {}",
    "deno.lock": "{}",
  }, (dir) => {
    const result = validateSkill(dir);
    equal(result.issues, []);
    equal(result.cycles, []);
    equal(
      result.edges.filter((e) => e.source === "SKILL.md").map(
        (e) => [e.target, e.line],
      ),
      [["LICENSE", 2], ["procedures/run.md", 4], ["assets/a b.png", 4]],
    );
  });
});

Deno.test("tests cannot rescue runtime orphans and runtime links cannot rescue fixtures", () => {
  fixture({
    "SKILL.md": "[wrong](tests/fixtures/unused.md)",
    "tests/README.md": "[test](check.ts)",
    "tests/check.ts": "import '../scripts/unused.ts';",
    "scripts/unused.ts": "",
    "tests/fixtures/unused.md": "",
    "tests/behaviour.md": "[case](fixtures/used.md)",
    "tests/fixtures/used.md": "",
  }, (dir) => {
    equal(validateSkill(dir).issues.map((i) => [i.code, i.source]), [[
      "orphan",
      "scripts/unused.ts",
    ], ["orphan", "tests/fixtures/unused.md"]]);
  });
});

Deno.test("reports strongly connected groups without rejecting reachable cycles", () => {
  fixture({
    "SKILL.md": "[a](assets/a.md)",
    "assets/a.md": "[b](b.md)",
    "assets/b.md": "[a](a.md)",
    "assets/c.md": "[d](d.md)",
    "assets/d.md": "[c](c.md)",
  }, (dir) => {
    const result = validateSkill(dir);
    equal(result.cycles, [["assets/a.md", "assets/b.md"], [
      "assets/c.md",
      "assets/d.md",
    ]]);
    equal(result.issues.map((i) => i.source), ["assets/c.md", "assets/d.md"]);
  });
});

Deno.test("requires direct entry links even for transitively reachable guidance", () => {
  fixture({
    "SKILL.md": "[run](procedures/run.md)",
    "procedures/run.md": "[guide](../references/guide.md)",
    "references/guide.md": "[next](../procedures/next.md)",
    "procedures/next.md": "",
  }, (dir) => {
    equal(validateSkill(dir).issues.map((i) => [i.code, i.source]), [[
      "indirect",
      "procedures/next.md",
    ], ["indirect", "references/guide.md"]]);
  });
});

Deno.test("broken links include source lines, destinations and invalid fragments", () => {
  fixture({
    "SKILL.md":
      "---\nlicense: ./gone.txt\n---\n[absent](assets/gone.json)\n[wrong](#wrong)\n[script](scripts/app.ts)",
    "scripts/app.ts": "// example\nexport * from './lost.ts';",
  }, (dir) => {
    equal(
      validateSkill(dir).issues.map(
        (i) => [i.source, i.line, i.destination, i.code],
      ),
      [
        ["SKILL.md", 2, "./gone.txt", "missing"],
        ["SKILL.md", 4, "assets/gone.json", "missing"],
        ["SKILL.md", 5, "#wrong", "anchor"],
        ["scripts/app.ts", 2, "./lost.ts", "missing"],
      ],
    );
  });
});

Deno.test("rejects traversal, absolute URLs to files, malformed escapes and symlinks", () => {
  fixture({
    "SKILL.md":
      "[other](../other/SKILL.md) [encoded](%2e%2e/escape) [file](file:///tmp/x) [absolute](/x) [bad](bad%xx) [tool](scripts/a.ts)",
    "scripts/a.ts": "import '../../other/impl.ts';",
  }, (dir) => {
    Deno.symlinkSync("..", join(dir, "outside"));
    equal(validateSkill(dir).issues.map((i) => i.code), [
      "unsupported",
      ...Array(6).fill("invalid-path"),
    ]);
  });
});

Deno.test("examples, incidental text, unused definitions and dynamic imports are not routes", () => {
  fixture({
    "SKILL.md":
      "---\nlicense: MIT\n---\n`[tool](scripts/a.ts)` scripts/a.ts\n\n```md\n[tool](scripts/a.ts)\n```\n\n[unused]: scripts/a.ts\n\n[web](https://example.org) [real](scripts/b.ts)",
    "scripts/b.ts": "// import './a.ts';\nimport('./a.ts');",
    "scripts/a.ts": "",
  }, (dir) => {
    equal(validateSkill(dir).issues.map((i) => [i.code, i.source]), [[
      "orphan",
      "scripts/a.ts",
    ]]);
  });
});

Deno.test("inventory includes unknown files and missing roots, but excludes authoring and cache trees", () => {
  fixture({
    ".template/topology/SKILL.md": "",
    "z/note.txt": "",
    "a/SKILL.md": "",
    "a/.cache/memo.md": "",
    "a/scripts/node_modules/dependency/a.ts": "",
  }, (dir) => {
    const all = validateCatalog(dir, []);
    equal(all.map((s) => s.name), ["a", "z"]);
    equal(all[0].issues, []);
    equal(all[1].issues.map((i) => i.code), ["unknown", "root"]);
    equal(validateCatalog(dir, ["--json", "a"]), [all[0]]);
    throws(() => validateCatalog(dir, ["../z"]), /Usage/);
    throws(() => validateCatalog(dir, ["missing"]), /Unknown skill/);
  });
});

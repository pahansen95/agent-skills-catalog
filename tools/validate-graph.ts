import { join, posix } from "node:path";
import GithubSlugger from "github-slugger";
import { fromMarkdown } from "mdast-util-from-markdown";
import { toString } from "mdast-util-to-string";
import ts from "typescript";
import { isScalar, LineCounter, parseDocument } from "yaml";

const ignored = [".git", ".cache", ".venv", "node_modules", "__pycache__"];
const metadata = [
  "LICENSE",
  "THIRD_PARTY_NOTICES.md",
  "agents/openai.yaml",
  "deno.json",
  "deno.lock",
];
const entry = "SKILL.md";
const testRoots = ["tests/README.md", "tests/behaviour.md"];

function classify(file: string) {
  if (metadata.includes(file)) return "metadata";
  if (file.startsWith("tests/")) return "development";
  if (
    file === entry || /^(references|procedures|scripts|assets)\//.test(file)
  ) return "runtime";
  return "unknown";
}

type Link = { source: string; line: number; destination: string };
type Issue = Link & { code: string; reason: string };
type Edge = Link & { target: string };

function markdown(
  source: string,
  text: string,
  links: Link[],
  issues: Issue[],
) {
  const anchors = new Set<string>();
  const slugger = new GithubSlugger();
  const add = (line: number, destination: string) =>
    links.push({ source, line, destination });
  // Preserve original line numbers without treating YAML as Markdown.
  if (source === entry && /^---\r?\n/.test(text)) {
    const header = /^---\r?\n([\s\S]*?)^---[ \t]*\r?$/m.exec(text);
    if (!header) {
      issues.push({
        source,
        line: 1,
        destination: "",
        code: "frontmatter",
        reason: "Missing closing delimiter",
      });
    } else {
      const counter = new LineCounter();
      const doc = parseDocument(header[1], { lineCounter: counter });
      for (const error of doc.errors) {
        issues.push({
          source,
          line: 1 + (error.linePos?.[0].line ?? 1),
          destination: "",
          code: "frontmatter",
          reason: error.message,
        });
      }
      const license = doc.get("license", true);
      if (
        isScalar(license) && typeof license.value === "string" &&
        /^(?:LICENSE$|\.{1,2}\/)|\.(?:md|txt)$/i.test(license.value)
      ) {
        add(1 + counter.linePos(license.range?.[0] ?? 0).line, license.value);
      }
      text = header[0].replace(/[^\n]/g, " ") + text.slice(header[0].length);
    }
  }
  const tree = fromMarkdown(text);
  type Node = typeof tree | (typeof tree.children)[number];
  const definitions = new Map<string, string>();
  function walk(node: Node, collect: boolean) {
    if (collect) {
      if (node.type === "definition" && !definitions.has(node.identifier)) {
        definitions.set(node.identifier, node.url);
      }
    } else {
      const line = node.position?.start.line ?? 1;
      switch (node.type) {
        case "heading":
          anchors.add(slugger.slug(toString(node, { includeHtml: false })));
          break;
        case "html":
          for (
            const match of node.value.matchAll(
              /<(?:a|span)\b[^>]*?\s(?:name|id)\s*=\s*(["'])(.*?)\1/gi,
            )
          ) anchors.add(match[2]);
          break;
        case "link":
        case "image":
          add(line, node.url);
          break;
        case "linkReference":
        case "imageReference": {
          const url = definitions.get(node.identifier);
          if (url !== undefined) add(line, url);
        }
      }
    }
    if ("children" in node) {
      for (const child of node.children) walk(child, collect);
    }
  }
  walk(tree, true);
  walk(tree, false);
  return anchors;
}

function imports(source: string, text: string, links: Link[]) {
  const file = ts.createSourceFile(source, text, ts.ScriptTarget.Latest);
  for (const statement of file.statements) {
    if (
      !ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)
    ) continue;
    const spec = statement.moduleSpecifier;
    if (
      !spec || !ts.isStringLiteral(spec) ||
      !/^(?:\.{1,2}\/|[\\/]|file:|[A-Za-z]:[\\/])/.test(spec.text)
    ) continue;
    links.push({
      source,
      line: file.getLineAndCharacterOfPosition(spec.getStart(file)).line + 1,
      destination: spec.text,
    });
  }
}

function resolve(link: Link) {
  const raw = link.destination;
  if (/^[a-z][\w+.-]*:/i.test(raw) && !/^(?:file:|[a-z]:[\\/])/i.test(raw)) {
    return;
  }
  const hash = raw.indexOf("#");
  const path = decodeURIComponent(
    (hash < 0 ? raw : raw.slice(0, hash)).split("?")[0],
  );
  const fragment = hash < 0 ? "" : decodeURIComponent(raw.slice(hash + 1));
  if (/^(?:\/|file:|[a-z]:)/i.test(path) || /[\\\0]/.test(path)) {
    throw new Error("Use a package-relative file path");
  }
  const target = path
    ? posix.join(posix.dirname(link.source), path)
    : link.source;
  if (target === ".." || target.startsWith("../")) {
    throw new Error("Path escapes the skill");
  }
  return { target, fragment };
}

// Strongly connected components keep cycle output bounded even in dense graphs.
function cycles(graph: Map<string, Set<string>>) {
  const index = new Map<string, number>(), low = new Map<string, number>();
  const stack: string[] = [],
    active = new Set<string>(),
    groups: string[][] = [];
  function visit(node: string) {
    index.set(node, index.size);
    low.set(node, index.get(node)!);
    active.add(node);
    stack.push(node);
    for (const child of graph.get(node)!) {
      if (!index.has(child)) {
        visit(child);
        low.set(node, Math.min(low.get(node)!, low.get(child)!));
      } else if (active.has(child)) {
        low.set(node, Math.min(low.get(node)!, index.get(child)!));
      }
    }
    if (low.get(node) !== index.get(node)) return;
    const group: string[] = [];
    while (active.has(node)) {
      const next = stack.pop()!;
      active.delete(next);
      group.push(next);
    }
    if (group.length > 1 || graph.get(node)!.has(node)) {
      groups.push(group.sort());
    }
  }
  for (const file of graph.keys()) if (!index.has(file)) visit(file);
  return groups;
}

export function validateSkill(dir: string) {
  const issues: Issue[] = [], links: Link[] = [], edges: Edge[] = [];
  const files: string[] = [];
  function report(source: string, code: string, reason: string) {
    issues.push({ source, line: 1, destination: "", code, reason });
  }
  function inventory(prefix: string) {
    const entries = [...Deno.readDirSync(join(dir, prefix))].map((e) => e.name)
      .sort();
    for (const name of entries) {
      const file = posix.join(prefix, name);
      const stat = Deno.lstatSync(join(dir, file));
      if (stat.isDirectory) { if (!ignored.includes(name)) inventory(file); }
      else if (stat.isFile) files.push(file);
      else {report(
          file,
          "unsupported",
          "Links and special files are not package artifacts",
        );}
    }
  }
  if (Deno.lstatSync(dir).isDirectory) inventory("");
  else {report(
      ".",
      "unsupported",
      "Expected a skill directory, not a symlink or file",
    );}
  const graph = new Map(files.map((file) => [file, new Set<string>()]));
  const anchors = new Map<string, Set<string>>();
  for (const file of files) {
    if (classify(file) === "unknown") {
      report(file, "unknown", "Unclassified artifact");
    }
    if (file.endsWith(".md")) {
      anchors.set(
        file,
        markdown(file, Deno.readTextFileSync(join(dir, file)), links, issues),
      );
    }
    if (file.endsWith(".ts")) {
      imports(file, Deno.readTextFileSync(join(dir, file)), links);
    }
  }
  for (const link of links) {
    let resolved;
    try {
      resolved = resolve(link);
    } catch (error) {
      issues.push({ ...link, code: "invalid-path", reason: String(error) });
      continue;
    }
    if (!resolved) continue;
    const { target, fragment } = resolved;
    if (!graph.has(target)) {
      issues.push({ ...link, code: "missing", reason: `No file at ${target}` });
    } else if (fragment && !anchors.get(target)?.has(fragment)) {
      issues.push({
        ...link,
        code: "anchor",
        reason: `No anchor #${fragment} in ${target}`,
      });
    } else {
      edges.push({ ...link, target });
      // Section navigation within a document is not an artifact dependency.
      if (target !== link.source || !fragment) {
        graph.get(link.source)!.add(target);
      }
    }
  }
  function reachable(roots: string[]) {
    const seen = new Set(roots);
    for (const file of seen) {
      for (const child of graph.get(file)!) {
        if (classify(child) === classify(file)) seen.add(child);
      }
    }
    return seen;
  }
  const roots = {
    runtime: files.filter((f) => f === entry),
    development: testRoots.filter((f) => graph.has(f)),
  };
  if (!roots.runtime.length) {
    report(entry, "root", "Missing runtime entry point");
  }
  const runtime = reachable(roots.runtime),
    development = reachable(roots.development);
  const artifacts = files.map((file) => ({ file, group: classify(file) }));
  for (const { file, group } of artifacts) {
    if (group !== "runtime" && group !== "development") continue;
    if (!(group === "runtime" ? runtime : development).has(file)) {
      report(file, "orphan", `Not reachable from ${group} roots`);
    } else if (
      /^(procedures|references)\//.test(file) && !graph.get(entry)?.has(file)
    ) report(file, "indirect", "Link directly from SKILL.md");
  }
  return { roots, artifacts, edges, cycles: cycles(graph), issues };
}

export function validateCatalog(base: string, args: string[]) {
  const names = args.filter((a) => a !== "--json");
  if (
    names.length > 1 ||
    (names.length && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(names[0]))
  ) throw new Error("Usage: validate-graph [skill-name] [--json]");
  const dirs = [...Deno.readDirSync(base)].filter((e) =>
    (e.isDirectory || e.isSymlink) && !ignored.includes(e.name) &&
    e.name !== ".template"
  ).map((e) => e.name).sort();
  if (names.length && !dirs.includes(names[0])) {
    throw new Error(`Unknown skill: ${names[0]}`);
  }
  if (!dirs.length) throw new Error("No skill packages found");
  return (names.length ? names : dirs).map((name) => ({
    name,
    ...validateSkill(join(base, name)),
  }));
}

if (import.meta.main) {
  const json = Deno.args.includes("--json");
  try {
    const skills = validateCatalog(
      join(import.meta.dirname!, "../skills"),
      Deno.args,
    );
    const ok = skills.every((s) => !s.issues.length);
    if (json) console.log(JSON.stringify({ ok, skills }, null, 2));
    else {for (const s of skills) {
        console.log(
          `${s.name}: ${s.artifacts.length} files, ${s.edges.length} edge${
            s.edges.length === 1 ? "" : "s"
          }, ${s.issues.length} errors`,
        );
        for (const group of s.cycles) {
          console.log(`  cycle group: ${group.join(", ")}`);
        }
        for (const i of s.issues) {
          console.error(
            `  ${i.source}:${i.line} [${i.code}] ${i.destination} ${i.reason}`,
          );
        }
      }}
    Deno.exitCode = ok ? 0 : 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (json) console.log(JSON.stringify({ ok: false, error: message }));
    else console.error(message);
    Deno.exitCode = 2;
  }
}

// Shared CLI boundary. The audit functions take ordinary data and paths.
import { readFileSync, writeFileSync } from "node:fs";
import { argv } from "node:process";

export const args = argv.slice(2);

export function option(name: string): string | undefined {
  const index = args.indexOf(name);
  return index < 0 ? undefined : args[index + 1];
}

export function readJson(path: string) {
  return JSON.parse(readFileSync(path, "utf8"));
}

export function writeJson(path: string, value: unknown): void {
  writeFileSync(path, JSON.stringify(value, null, 2));
}

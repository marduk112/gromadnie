#!/usr/bin/env node
/**
 * THE POLISH TEXTS LIVE BESIDE UPSTREAM'S MODULES, not inside them: `messages/pl/<name>` (an
 * experiment: `messages.pl.ts`). A module of theirs carries two lines for it, an import and `pl,`.
 *
 * After a merge from upstream, take THEIR side of a conflicting messages module and run this:
 *
 *   node scripts/pl-wire.mjs           # puts the two lines back
 *   node scripts/pl-wire.mjs --check   # only reports; exit 1 if anything is missing
 *
 * Then `tsc` names any Polish text that is missing.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

/** [upstream's module, the import that brings in its Polish] */
const pairs = [];
for (const [workspace, ext] of [
  ["next-app/lib/i18n/messages", ""],
  ["backend/src/messages", ".ts"],
  ["mobile/src/i18n/messages", ""],
]) {
  for (const file of readdirSync(join(root, workspace, "pl"))) {
    pairs.push([`${workspace}/${file}`, `./pl/${ext ? file : file.replace(/\.tsx?$/, "")}`]);
  }
}
for (const [workspace, ext] of [
  ["next-app/experiments", ""],
  ["backend/src/experiments", ".ts"],
]) {
  for (const dir of readdirSync(join(root, workspace), { recursive: true })) {
    const twin = `${workspace}/${dir}/messages.pl.ts`;
    if (existsSync(join(root, twin))) pairs.push([twin.replace(".pl.ts", ".ts"), `./messages.pl${ext}`]);
  }
}

const problems = [];
let wired = 0;
for (const [module, spec] of pairs) {
  const path = join(root, module);
  if (!existsSync(path)) {
    problems.push(`${module}: gone upstream, but its Polish file is still here`);
    continue;
  }
  const before = readFileSync(path, "utf8");
  let text = before;
  const line = `import pl from "${spec}";\n`;
  if (!text.includes(line)) {
    const first = Math.max(text.search(/^import /m), 0);
    text = text.slice(0, first) + line + text.slice(first);
  }
  const call = /\bdefineMessages(<[^\n]*>)?\(\{\n/.exec(text);
  if (!call) {
    problems.push(`${module}: no "defineMessages({" to wire into`);
    continue;
  }
  const at = call.index + call[0].length;
  if (!/^\s*pl\s*[,:]/m.test(text.slice(at))) text = `${text.slice(0, at)}  pl,\n${text.slice(at)}`;
  if (text === before) continue;
  wired++;
  if (check) problems.push(`${module}: its Polish is not wired in`);
  else writeFileSync(path, text);
}

console.log(`${pairs.length} modules with Polish, ${check ? "to wire" : "wired"}: ${wired}`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

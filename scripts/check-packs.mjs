import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const write = process.argv.includes("--write");
const sizes = { core: 8, diagnosis: 6, ui: 6, i18n: 5, full: 13 };
const packs = {};
const inventory = new Map();
for (const group of fs.readdirSync(path.join(root, "skills"))) {
  if (group.startsWith(".")) continue;
  for (const folder of fs.readdirSync(path.join(root, "skills", group))) {
    if (folder.startsWith(".")) continue;
    const key = "skills/" + group + "/" + folder;
    const content = read(key + "/SKILL.md");
    const name = content.match(/^---\r?\nname:\s*([a-z0-9-]+)\r?\ndescription:\s*.+\r?\n---/m)?.[1];
    assert.equal(name, folder, key + ": unexpected skill name or frontmatter");
    assert(!inventory.has(name), "Duplicate skill " + name);
    inventory.set(name, key);
  }
}
const names = fs.readdirSync(path.join(root, "packs")).filter(f => f.endsWith(".json"));
assert.deepEqual(names.sort(), Object.keys(sizes).map(k => k + ".json").sort());
for (const [key, size] of Object.entries(sizes)) {
  const pack = JSON.parse(read("packs/" + key + ".json"));
  assert.equal(pack.name, key);
  assert.equal(pack.skills.length, size);
  assert.equal(new Set(pack.skills).size, size);
  for (const dir of pack.skills) assert.equal(inventory.get(path.basename(dir)), dir);
  packs[key] = pack.skills;
}
assert.deepEqual([...inventory.values()].sort(), [...packs.full].sort());

const files = ["README", "docs/quick-start", "docs/use-with-codex", "docs/skill-index"];
for (const doc of files) for (const language of ["", ".zh-CN"]) {
  const file = doc + language + ".md";
  const prefix = doc.includes("/") ? "../" : "";
  const link = dir => "[" + path.basename(dir) + "](" + prefix + dir + "/SKILL.md)";
  const table = doc === "docs/skill-index";
  const body = table ? Object.entries(packs).map(([key, members]) =>
    "| [" + key + "](../packs/" + key + ".json) | " + members.length + " | " +
    members.map(link).join(", ") + " |").join("\n") :
    packs.core.map((dir, index) => (index + 1) + ". " + link(dir) + " · `" + dir + "`").join("\n");
  const text = read(file);
  const start = "<!-- pack:start -->";
  const end = "<!-- pack:end -->";
  const pattern = /<!-- pack:start -->[\s\S]*?<!-- pack:end -->/g;
  assert.equal(text.match(pattern)?.length, 1, file);
  const generated = text.replace(pattern, () => start + "\n" + (table ?
    (language ? "| 技能包 | 数量 | 成员 |" : "| Pack | Count | Members |") + "\n| --- | --- | --- |\n" : "") + body + "\n" + end);
  if (write && text !== generated) fs.writeFileSync(path.join(root, file), generated);
  else assert.equal(generated, text, file + " drift. Run node scripts/check-packs.mjs --write");
}

const rows = JSON.parse(read("evaluations/routing-cases.json"));
assert.equal(new Set(rows.map(r => r.id)).size, rows.length);
for (const row of rows) {
  assert(row.en && row.zh && row.criterion && typeof row.mayEdit === "boolean");
  assert(row.required.every(n => inventory.has(n)), row.id);
}
assert.equal(rows.filter(r => !r.holdout).length, 6);
console.log("Verified", inventory.size, "skills, 5 packs, 8 guides and", rows.length, "routing cases.");

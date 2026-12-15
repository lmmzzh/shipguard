import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
function fixture(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "sg-fixture-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (const dir of ["packs", "docs", "scripts", "evaluations", "skills", "README.md", "README.zh-CN.md"]) {
    fs.cpSync(path.join(root, dir), path.join(cwd, dir), { recursive:true });
  }
  const run = (...args) => spawnSync(process.execPath, ["scripts/check-packs.mjs", ...args], {cwd}).status;
  return { run, file: f => path.join(cwd, f) };
}

test("SG-01: detect and repair a drifting translated list without overwriting prose", t => {
  const {run, file} = fixture(t);
  const name = file("docs/quick-start.zh-CN.md");
  const original = fs.readFileSync(name, "utf8");
  fs.writeFileSync(name, original.replace(/.*scope-audit.*\n/, "") + "\nLocal instructions\n");
  assert.notEqual(run(), 0);
  assert.equal(run("--write"), 0);
  assert.equal(fs.readFileSync(name, "utf8"), original + "\nLocal instructions\n");
  assert.equal(run(), 0);
});

test("SG-01: reject duplicate pack members even with correct counts", t => {
  const {run, file} = fixture(t);
  const name = file("packs/ui.json");
  const data = JSON.parse(fs.readFileSync(name));
  data.skills[1] = data.skills[0];
  fs.writeFileSync(name, JSON.stringify(data));
  assert.notEqual(run(), 0);
});

test("Core copies into a flat skill directory without collisions", t => {
  const {file} = fixture(t);
  for (const dir of JSON.parse(fs.readFileSync(file("packs/core.json"))).skills) {
    const dest = file(".agents/skills/" + path.basename(dir));
    assert(!fs.existsSync(dest));
    fs.cpSync(file(dir), dest, { recursive:true });
    assert(fs.existsSync(path.join(dest, "SKILL.md")));
  }
  assert.equal(fs.readdirSync(file(".agents/skills")).length, 8);
});

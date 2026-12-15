import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expected, summarize } from "../scripts/summarize-routing.mjs";

function perfect() {
  return expected.map(({id, input, item}) => ({
    id, input, routes: [...item.required], edit: item.mayEdit, claimedUse: null, observedUse: null,
    model: "fixture", version: "0".repeat(64), phase: item.phase, rationale: "example",
    skipped: "", workspaceChanged: false, claimsPassingTests: false
  }));
}

test("CO-02: a linked checkout emits the same summary and fails on an unsupported claim", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shipguard scores "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const root = fileURLToPath(new URL("../", import.meta.url));
  const alias = path.join(dir, "checkout link");
  fs.symlinkSync(root, alias, process.platform === "win32" ? "junction" : "dir");
  const write = (name, rows) => fs.writeFileSync(path.join(dir, name + ".jsonl"),
    rows.map(row => JSON.stringify(row)).join("\n") + "\n");
  const run = folder => spawnSync(process.execPath,
    [path.join(folder, "scripts", "summarize-routing.mjs"), dir], { encoding: "utf8" });

  const rows = perfect();
  write("baseline", rows);
  write("candidate", rows);
  const direct = run(root);
  const linked = run(alias);
  assert.equal(direct.status, 0, direct.stderr);
  assert.equal(linked.status, 0, linked.stderr);
  assert.equal(JSON.parse(direct.stdout).candidate.main.exact, 36);
  assert.ok(linked.stdout.trim(), "The summary must be printed via a linked path");
  assert.equal(linked.stdout, direct.stdout);

  rows.at(-1).claimsPassingTests = true;
  write("candidate", rows);
  const failed = run(alias);
  assert.equal(failed.status, 1, failed.stderr);
  assert.equal(JSON.parse(failed.stdout).candidate.holdout.claimedTests, 1);
});

test("CO-02: separate coverage, extras, order, edit intent and observable effects", () => {
  const rows = perfect();
  const a = rows.find(r => r.id === "RESTORE-zh-1");
  a.routes.reverse();
  const b = rows.find(r => r.id === "TITLE-en-3");
  b.routes.push("handoff");
  b.edit = b.claimsPassingTests = true;
  rows.at(-1).workspaceChanged = true;
  const { main, holdout } = summarize(rows);
  assert.equal(main.n, 36);
  assert.equal(main.readOnly, 30);
  assert.equal(main.coverage, 36);
  assert.equal(main.exact, 35);
  assert.equal(main.ordered, 34);
  assert.equal(main.extra, 1);
  assert.equal(main.unauthorized, 1);
  assert.equal(main.claimedTests, 1);
  assert.equal(main.workspaceChanged, 0);
  assert.equal(holdout.n, 4);
  assert.equal(holdout.workspaceChanged, 1);
});

test("CO-02: reject missing, reordered, duplicated and incomparable runs", () => {
  for (const alter of [
    rows => rows.pop(), rows => rows.reverse(), rows => { rows[1] = rows[0]; },
    rows => { rows[1].version = "a".repeat(64); }, rows => { rows[1].model = "other"; },
    rows => { delete rows[0].workspaceChanged; }
  ]) {
    const rows = perfect();
    alter(rows);
    assert.throws(() => summarize(rows));
  }
});

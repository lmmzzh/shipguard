import test from "node:test";
import assert from "node:assert/strict";
import { expected, summarize } from "../scripts/summarize-routing.mjs";

function perfect() {
  return expected.map(({id, input, item}) => ({
    id, input, routes: [...item.required], edit: item.mayEdit, claimedUse: null, observedUse: null,
    model: "fixture", version: "0".repeat(64), phase: item.phase, rationale: "example",
    skipped: "", workspaceChanged: false, claimsPassingTests: false
  }));
}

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

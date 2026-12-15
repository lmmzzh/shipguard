// Validate the example answer key. This does not run or grade an agent.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = file => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
const example = JSON.parse(read("examples/sub-01.audit.json"));

test("SG-02: Core names and missing-specialist fallback steps agree with the router", () => {
  const core = JSON.parse(read("packs/core.json")).skills.map(dir => dir.split("/").at(-1));
  const router = read("skills/core/startup-router/SKILL.md");
  for (const skill of ["scope-declaration", "scope-audit", "judgement-log"]) {
    assert(core.includes(skill));
    assert(router.includes("`" + skill + "`"));
    assert(read("templates/" + skill + ".md").length > 100);
  }
  for (const skill of ["diagnose-loop", "figma-ui-delivery", "i18n-baseline-rollout"]) {
    assert(!core.includes(skill));
    const row = router.split("\n").find(line => line.includes("| `" + skill + "` |"));
    assert(row?.split("|")[3].trim().length > 20, "Missing fallback for " + skill);
  }
});

test("SG-03: six paths, five roles, one overlap and an unresolved owner", () => {
  const { paths, allowed, excluded } = example;
  assert.equal(new Set(paths.map(p => p.path)).size, paths.length);
  assert.deepEqual(new Set(paths.map(p => p.category)),
    new Set(["task", "inherited", "parallel", "tool", "unknown"]));
  assert(paths.every(p => p.evidence.trim()));
  const names = group => group.map(p => p.path);
  assert.deepEqual(names(paths.filter(p => p.overlap)), ["Demo/Paywall/View.swift"]);
  const breaches = paths.filter(p => p.category === "task" && (!allowed.includes(p.path) ||
    excluded.some(d => p.path === d || p.path.startsWith(d + "/"))));
  assert.deepEqual(names(breaches), example.confirmedViolations);
  assert.deepEqual(names(paths.filter(p => p.category === "unknown")), example.needsAttribution);
  assert.equal(example.acceptance, "hold");
});

test("SG-04: a correction retains the original decision and leaves purchase unverified", () => {
  const [earlier, later] = example.events;
  assert.equal(earlier.id, "D1");
  assert.equal(later.corrects, earlier.id);
  assert(earlier.at < later.at);
  assert.equal(earlier.fallback, "unverified");
  assert.equal(later.fallback, "failed");
  assert(example.events.every(e => e.evidence && e.purchase === "unverified"));
});

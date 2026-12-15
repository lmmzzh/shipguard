// Explicit opt-in only. A full comparison starts 80 model sessions.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = fs.realpathSync(fileURLToPath(new URL("../", import.meta.url)));
const [baseline, results, consent] = process.argv.slice(2);
if (!baseline || !results || consent !== "--run") {
  console.error("Usage: node scripts/compare-routing.mjs BASELINE_CHECKOUT EXTERNAL_OUTPUT_DIR --run");
  process.exit(2);
}
const old = fs.realpathSync(baseline);
const output = path.resolve(results);
const members = root => JSON.parse(fs.readFileSync(path.join(root, "packs/full.json"))).skills.slice().sort();
if (old === here || JSON.stringify(members(old)) !== JSON.stringify(members(here))) {
  throw Error("Use two separate checkouts with the same Full pack membership.");
}
const base = fs.realpathSync(path.dirname(output));
if ([here, old].some(root => root === base || base.startsWith(root + path.sep))) {
  throw Error("Select a private destination outside both checkouts.");
}
if (!fs.existsSync(output)) fs.mkdirSync(output, { mode: 0o700 });
if (fs.lstatSync(output).isSymbolicLink()) throw Error("Refusing linked output.");
const work = path.join(output, "workspace");
if (!fs.existsSync(work)) fs.mkdirSync(work, { mode: 0o700 });
if (fs.lstatSync(work).isSymbolicLink()) throw Error("Refusing linked workspace.");
// A run can be resumed if the model service is interrupted. The scorer checks order.
for (const [label, dir] of [["baseline", old], ["candidate", here]]) {
  const file = path.join(output, label + ".jsonl");
  if (fs.existsSync(file) && fs.lstatSync(file).isSymbolicLink()) throw Error("Refusing linked results.");
  for (const [n, group] of [["3", "--run"], ["1", "--holdout"]]) {
    execFileSync(process.execPath, [path.join(here, "scripts/routing-study.mjs"), dir, file, n, group], {
      env: { ...process.env, SHIPGUARD_STUDY_DIR: work }, stdio: "inherit"
    });
  }
}

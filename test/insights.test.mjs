import test from "node:test";
import assert from "node:assert/strict";
import { diagnose, propose } from "../skills/formpine/scripts/insights.mjs";
import { validate, config } from "../skills/formpine/scripts/schema.mjs";
import {
  discover,
  placement,
} from "../skills/formpine/scripts/project-context.mjs";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
test("local design, placement, diagnosis and independent consent", (t) => {
  const cwd = process.cwd(),
    d = mkdtempSync(join(tmpdir(), "pine-site-"));
  t.after(() => {
    process.chdir(cwd);
    rmSync(d, { recursive: true, force: true });
  });
  process.chdir(d);
  writeFileSync(
    "pricing.vue",
    "<template><h2>Join our waitlist</h2><button>Join</button></template>",
  );
  assert.deepEqual(discover().layouts, ["pricing.vue"]);
  const result = propose({ file: "pricing.vue" });
  assert.equal(result.template, "waitlist");
  validate(result.draft);
  assert.equal(placement({ file: "pricing.vue" }).placement[0].nearCTA, true);
  assert.equal(
    diagnose({ views: 40, starts: 20, completed: 5 }).startToCompletion,
    0.25,
  );
  for (const s of ["forms:revise", "forms:integrate"])
    assert.ok(!config.profiles.full.includes(s));
});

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
test("event slots are explicit choices, not start and end times", (t) => {
  const cwd = process.cwd(), dir = mkdtempSync(join(tmpdir(), "slots-"));
  t.after(() => { process.chdir(cwd); rmSync(dir, { recursive: true }); });
  process.chdir(dir);
  function draft(text) {
    writeFileSync("event.md", text);
    const {draft} = propose({file:"event.md",language:"zh"});
    validate(draft);
    return draft.fields[0];
  }
  assert.deepEqual(draft("摄影工作坊。周六有两场线上活动，可选上午 10 点或下午 3 点，均为北京时间。").options, ["上午 10 点","下午 3 点"]);
  assert.deepEqual(draft("Workshop: choose 10 am or 3 pm").options, ["10 am","3 pm"]);
  assert.equal(draft("活动场次 10:00-12:00").type, "email");
  assert.equal(draft("Workshop: choose 10 am or 3 pm or 6 pm").type, "email");
  assert.equal(draft("Contact us: choose 10 am or 3 pm").type, "email");
});

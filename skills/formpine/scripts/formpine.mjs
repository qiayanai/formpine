import { createClient, safeMessage } from "./client.mjs";
import { validate, config } from "./schema.mjs";
import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
const [action, ...args] = process.argv.slice(2);
const noInput = [
  "login",
  "logout",
  "status",
  "capabilities",
  "doctor",
  "examples",
  config.list,
];
const commands = [...noInput, "validate", ...Object.keys(config.inputs)];
let data = {};
const print = (v) => console.log(JSON.stringify(v));
function check(ok, msg) {
  if (!ok) throw new Error(msg);
}
function input() {
  if (noInput.includes(action)) {
    check(!args.length, "No arguments expected");
    return {};
  }
  if (!args.length || args[0] === "--file") {
    check(!args.length || args.length === 2, "Use --file PATH");
    check(
      args.length || !process.stdin.isTTY,
      "Provide JSON on stdin or --file PATH",
    );
    const raw = readFileSync(args[1] ?? 0, "utf8");
    check(Buffer.byteLength(raw) < 131072, "Input too large");
    try {
      return JSON.parse(raw);
    } catch {
      throw Error("Expected one JSON object");
    }
  }
  const obj = {};
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i].slice(2);
    check(
      ["--id", "--days", "--offset"].includes(args[i]) &&
        args[i + 1] &&
        !Object.hasOwn(obj, flag),
      "Use --id, --days, --offset or a JSON file",
    );
    obj[flag] = flag === "id" ? args[i + 1] : Number(args[i + 1]);
  }
  return obj;
}
async function main() {
  if (!action || action === "--help")
    return print({
      commands,
      usage:
        "JSON on stdin, --file PATH, or --id ID [--days N]. See references/commands.md",
    });
  check(commands.includes(action), "Unknown command. See --help");
  data = input();
  if (action === "examples")
    return print(
      readdirSync(new URL("../examples/", import.meta.url))
        .filter((x) => x.endsWith(".json"))
        .sort(),
    );
  if (action === "doctor") {
    const mac = process.platform === "darwin";
    const has = (path) =>
      spawnSync("/bin/sh", ["-c", 'command -v "$1"', "sh", path]).status === 0;
    const checks = {
      node18: Number(process.versions.node.split(".")[0]) >= 18,
      desktop: ["darwin", "linux"].includes(process.platform),
      browserLauncher: has(mac ? "open" : "xdg-open"),
      credentialTool: has(mac ? "/usr/bin/security" : "secret-tool"),
    };
    return print({
      checks,
      toolsFound: Object.values(checks).every(Boolean),
      note: "Only executable availability checked. Login requires a desktop browser and unlocked credential store.",
    });
  }
  if (action === "update_form") {
    check(data && typeof data === "object", "Supply a patch");
    const { id, revision, ...patch } = data;
    check(
      typeof id === "string" &&
        config.id.test(id) &&
        Number.isSafeInteger(revision) &&
        revision > 0,
      "Supply the current form ID and revision",
    );
    check(
      !("language" in patch) &&
        !("requestId" in patch) &&
        Object.keys(patch).length,
      "Use title, intro, embed or a complete fields array",
    );
    validate({
      title: "Validation",
      fields: [{ label: "Validation", type: "text", required: false }],
      ...patch,
    });
  } else if (
    action === "validate" ||
    action === "create_form" ||
    action === "draft_support"
  ) {
    validate(data);
    if (action === "validate") return print({ valid: true, local: true });
    if (action === "draft_support")
      return print({ state: "Local draft", ...data });
    data.requestId ??= randomUUID();
  } else if (!noInput.includes(action)) {
    const fields = config.inputs[action];
    check(
      data &&
        typeof data === "object" &&
        !Array.isArray(data) &&
        Object.keys(data).length === fields.length &&
        fields.every((f) => Object.hasOwn(data, f)),
      "Expected fields: " + fields.join(", "),
    );
    if (fields.includes("id"))
      check(
        typeof data.id === "string" && config.id.test(data.id),
        "Invalid ID",
      );
    if (fields.includes("days"))
      check([1, 7, 30, 90].includes(data.days), "Choose 1, 7, 30 or 90 days");
    if (fields.includes("offset"))
      check(
        Number.isSafeInteger(data.offset) && data.offset >= 0,
        "Invalid offset",
      );
    if (fields.includes("revision"))
      check(
        Number.isSafeInteger(data.revision) &&
          data.revision > 0 &&
          typeof data.confirmedTitle === "string" &&
          data.confirmedTitle.trim(),
        "Review the exact current revision and title",
      );
  }
  try {
    const client = createClient(config);
    print(await client(action === "list_page" ? config.list : action, data));
  } catch (e) {
    throw Error(safeMessage(e));
  }
}
main().catch((e) => {
  console.error(
    JSON.stringify({
      error: e.code ? "Cannot read input or bundled file" : e.message,
      requestId:
        action === "create_form" && config.id.test(String(data?.requestId))
          ? data.requestId
          : undefined,
    }),
  );
  process.exitCode = 1;
});

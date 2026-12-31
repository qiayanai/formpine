import { createClient, safeMessage } from "./client.mjs";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
const [action, ...extra] = process.argv.slice(2);
const commands = [
  "login",
  "logout",
  "status",
  "list_forms",
  "list_page",
  "get_form",
  "create_form",
  "publish_form",
  "get_form_stats",
];
if (!commands.includes(action) || extra.length) {
  console.log(
    JSON.stringify({
      commands,
      input:
        "JSON on stdin for get_form, create_form, publish_form and get_form_stats. No input for list_forms (first page). Use list_page with JSON offset for further pages.",
    }),
  );
  process.exitCode = action === "--help" ? 0 : 1;
} else {
  let data = {};
  try {
    if (!["login", "logout", "status", "list_forms"].includes(action))
      data = JSON.parse(readFileSync(0, "utf8"));
    if (action === "create_form") data.requestId ??= randomUUID();
    const client = createClient({
      issuer: "https://formpine.com",
      path: "/api/agent/v1",
      app: "FormPine",
      scopes: ["forms:read", "forms:create", "stats:read", "forms:publish"],
    });
    console.log(
      JSON.stringify(
        await client(action === "list_page" ? "list_forms" : action, data),
      ),
    );
  } catch (e) {
    console.error(
      JSON.stringify({
        error:
          e instanceof SyntaxError
            ? "Expected valid JSON on stdin."
            : safeMessage(e),
        requestId: action === "create_form" ? data?.requestId : undefined,
      }),
    );
    process.exitCode = 1;
  }
}

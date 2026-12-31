import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createClient } from "../skills/formpine/scripts/client.mjs";
test("FormPine skill ships the standalone client without MCP dependencies", () => {
  assert(
    !readFileSync("skills/formpine/agents/openai.yaml", "utf8").includes("mcp"),
  );
});
test("A second product can use its own client and credential store", async () => {
  const call = createClient({
    issuer: "https://example.test",
    path: "/api/agent/v1",
    app: "ChatPine",
    scopes: ["sites:read"],
    store: { read: () => null },
  });
  assert.deepEqual(await call("status"), { connected: false });
  await assert.rejects(call("../invalid"));
  assert.throws(() =>
    createClient({
      issuer: "http://example.test",
      path: "/api/agent/v1",
      app: "ChatPine",
      scopes: [],
    }),
  );
});

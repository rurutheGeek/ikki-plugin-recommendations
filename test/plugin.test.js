const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("the script fills what plugin.json declares", async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "../plugin.json"), "utf8"));
  const { default: start } = await import("../main.js");
  const filled = [];
  start(new Proxy({}, { get: (_, name) => (id) => { if (name === "page" || name === "home") filled.push(`${name} ${id}`); return ""; } }));
  assert.deepEqual(filled.sort(), [...manifest.home.map((x) => `home ${x.id}`), ...manifest.pages.map((x) => `page ${x.id}`)].sort());
});

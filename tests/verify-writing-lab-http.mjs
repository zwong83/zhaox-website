import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

// Run against the built local preview, not an arbitrary external environment.
const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3000");
assert.equal(origin.protocol, "http:");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname));
const draftMarker = "DRAFT-ONLY-WL-SENTINEL";
const draftTitle = "Designing ZhaoX. around product intent";
const routes = [
  ["/", 200],
  ["/about", 200],
  ["/projects", 200],
  ["/projects/zhaox", 200],
  ["/expertise", 200],
  ["/writing/motion-controls", 200],
  ...["api-playground", "cache", "database", "design-system", "agent", "product-builder"].map(id => ["/lab/" + id, 200]),
  ["/contact", 200],
  ["/brand", 200],
  ["/writing", 200],
  ["/writing/designing-zhaox", 404],
  ["/writing/not-a-published-article", 404],
  ["/lab", 200],
  ["/lab/signal-field", 200],
  ["/lab/system-sketch", 200],
  ["/lab/not-an-experiment", 404],
];
const responses = new Map();

for (const [path, expectedStatus] of routes) {
  const response = await fetch(new URL(path, origin), { redirect: "error", signal: AbortSignal.timeout(10_000) });
  const html = await response.text();
  assert.equal(response.status, expectedStatus, `${path} status`);
  assert.ok(!html.includes(draftMarker), `${path} must not leak the draft`);
  assert.ok(!html.includes(draftTitle), `${path} must not leak the draft title`);
  responses.set(path, html);
}

assert.match(responses.get("/"), /full-stack software engineer/i);
assert.match(responses.get("/projects"), /href="\/projects\/zhaox"/);
assert.match(responses.get("/projects/zhaox"), /Design trade-offs/);
assert.match(responses.get("/writing"), /href="\/writing\/motion-controls"/);
assert.match(responses.get("/expertise"), /Choose an area of expertise/);
assert.match(responses.get("/writing"), /Writing/);
assert.match(responses.get("/lab"), /Signal field/);
assert.match(responses.get("/lab"), /System sketch/);
assert.ok(!responses.get("/writing").includes('href="/writing/designing-zhaox"'));

async function inspectClientArtifacts(directory) {
  let checked = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) checked += await inspectClientArtifacts(path);
    else if (/\.(?:js|json|html|txt)$/.test(entry.name)) {
      const artifact = await readFile(path, "utf8");
      assert.ok(!artifact.includes(draftMarker) && !artifact.includes(draftTitle), `${path} leaks a draft`);
      checked += 1;
    }
  }
  return checked;
}

const clientArtifacts = await inspectClientArtifacts(".next/static");
assert.ok(clientArtifacts > 0, "Expected a production client build to inspect");
console.log(JSON.stringify({ result: "pass", routes: routes.length, clientArtifacts, draftAbsent: true }, null, 2));

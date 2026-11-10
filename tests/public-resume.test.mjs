import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { join } from "node:path";
import { test } from "node:test";
import { getPublicResume } from "../src/lib/public-resume.ts";

function createWorkspace() {
  fs.mkdirSync(".next", { recursive: true });
  return fs.mkdtempSync(join(".next", "resume-unit-"));
}

function createResumeDirectory(workspace) {
  const directory = join(workspace, "public", "resume");
  fs.mkdirSync(directory, { recursive: true });
  return directory;
}

const resumeName = "zhaox-resume.pdf";
const pdfHeader = "%PDF-1.7\n";
const validationError = /Cannot validate public\/resume\/zhaox-resume\.pdf/;

test("returns null when the public directory, résumé directory, or PDF is missing", () => {
  const workspace = createWorkspace();
  assert.equal(getPublicResume(workspace), null);
  fs.mkdirSync(join(workspace, "public"));
  assert.equal(getPublicResume(workspace), null);
  createResumeDirectory(workspace);
  assert.equal(getPublicResume(workspace), null);
});

test("returns the same-origin path and download filename for a valid header", () => {
  const workspace = createWorkspace();
  fs.writeFileSync(join(createResumeDirectory(workspace), resumeName), pdfHeader);
  assert.deepEqual(getPublicResume(workspace), {
    href: "/resume/zhaox-resume.pdf",
    filename: "ZhaoX-Resume.pdf",
  });
});

for (const [description, content] of [["empty", ""], ["truncated", "%PDF-1"], ["invalid", "not a PDF"]]) {
  test(`rejects PDF input when the header is ${description}`, () => {
    const workspace = createWorkspace();
    fs.writeFileSync(join(createResumeDirectory(workspace), resumeName), content);
    assert.throws(() => getPublicResume(workspace), validationError);
  });
}

test("rejects a directory at the PDF path", () => {
  const workspace = createWorkspace();
  fs.mkdirSync(join(createResumeDirectory(workspace), resumeName));
  assert.throws(() => getPublicResume(workspace), validationError);
});

test("rejects a PDF symlink even when its target has a valid header", () => {
  const workspace = createWorkspace();
  fs.writeFileSync(join(workspace, resumeName), pdfHeader);
  fs.symlinkSync(`../../${resumeName}`, join(createResumeDirectory(workspace), resumeName));
  assert.throws(() => getPublicResume(workspace), validationError);
});

test("rejects a symlink to an absent file instead of treating it as missing", () => {
  const workspace = createWorkspace();
  fs.symlinkSync("missing.pdf", join(createResumeDirectory(workspace), resumeName));
  assert.throws(() => getPublicResume(workspace), validationError);
});

test("rejects a symlink in the public directory path", () => {
  const workspace = createWorkspace();
  const assets = join(workspace, "assets");
  fs.mkdirSync(join(assets, "resume"), { recursive: true });
  fs.writeFileSync(join(assets, "resume", resumeName), pdfHeader);
  fs.symlinkSync("assets", join(workspace, "public"), "dir");
  assert.throws(() => getPublicResume(workspace), validationError);
});

test("reports a denied open instead of returning an unavailable résumé", (context) => {
  const workspace = createWorkspace();
  const file = join(createResumeDirectory(workspace), resumeName);
  fs.writeFileSync(file, pdfHeader);
  const open = fs.openSync;
  context.mock.method(fs, "openSync", (path, ...args) => {
    if (path === file) throw Object.assign(new Error("Permission denied"), { code: "EACCES" });
    return open(path, ...args);
  });
  syncBuiltinESMExports();

  try {
    assert.throws(() => getPublicResume(workspace), (error) => {
      assert.match(error.message, validationError);
      assert.equal(error.cause.code, "EACCES");
      return true;
    });
  } finally {
    context.mock.restoreAll();
    syncBuiltinESMExports();
  }
});

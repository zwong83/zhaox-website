import { closeSync, constants, fstatSync, lstatSync, openSync, readSync } from "node:fs";
import { dirname, join } from "node:path";

const resumeAsset = "resume/zhaox-resume.pdf";
const publicResume = {
  href: `/${resumeAsset}`,
  filename: "ZhaoX-Resume.pdf",
} as const;

export function getPublicResume(projectDirectory = process.cwd()) {
  const publicDirectory = join(projectDirectory, "public");
  const resumePath = join(publicDirectory, resumeAsset);

  try {
    for (const directory of [publicDirectory, dirname(resumePath)]) {
      const entry = lstatSync(directory, { throwIfNoEntry: false });
      if (!entry) return null;
      if (!entry.isDirectory()) throw new Error("Expected a real directory.");
    }

    const candidate = lstatSync(resumePath, { throwIfNoEntry: false });
    if (!candidate) return null;
    if (!candidate.isFile()) throw new Error("Expected a regular file.");

    const file = openSync(resumePath, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
      if (!fstatSync(file).isFile()) throw new Error("Expected a regular file.");

      const header = Buffer.alloc(8);
      const bytesRead = readSync(file, header, 0, header.length, 0);
      if (bytesRead !== header.length || !/^%PDF-\d\.\d$/.test(header.toString("latin1"))) {
        throw new Error("Expected a valid PDF header.");
      }
    } finally {
      closeSync(file);
    }

    return publicResume;
  } catch (cause) {
    throw new Error(`Cannot validate public/${resumeAsset}. Check that it is a readable PDF at the expected path.`, { cause });
  }
}

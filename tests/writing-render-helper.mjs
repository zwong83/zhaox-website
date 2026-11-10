import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

// Transpile only the real components under test; CSS names stay visible for DOM assertions.
export async function loadWritingModule(relativeFile) {
  const root = process.cwd();
  const outputRoot = path.join(root, '.next', 'writing-component-tests');
  const compiled = new Map();
  function compile(sourcePath) {
    if (compiled.has(sourcePath)) return compiled.get(sourcePath);
    const target = path.join(outputRoot, path.relative(root, sourcePath).replace(/\.tsx?$/, '.mjs'));
    compiled.set(sourcePath, target);
    let output = ts.transpileModule(fs.readFileSync(sourcePath, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    }).outputText;
    output = output.replace(/import (\w+) from ["'][^"']+\.css["'];/g,
      'const $1 = new Proxy({}, { get: (_, key) => String(key) });');
    output = output.replace(/from (["'])([^"']+)\1/g, (match, quote, specifier) => {
      if (specifier === 'next/link') return 'from "next/link.js"';
      if (!specifier.startsWith('@/') && !specifier.startsWith('.')) return match;
      const base = specifier.startsWith('@/') ? path.join(root, 'src', specifier.slice(2)) : path.resolve(path.dirname(sourcePath), specifier);
      const dependency = [base, `${base}.ts`, `${base}.tsx`].find(file => fs.existsSync(file) && fs.statSync(file).isFile());
      if (!dependency) throw new Error(`Cannot resolve ${specifier} from ${sourcePath}`);
      return `from ${JSON.stringify(pathToFileURL(compile(dependency)).href)}`;
    });
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.writeFileSync(target, output);
    return target;
  }
  return import(pathToFileURL(compile(path.join(root,relativeFile))).href);
}

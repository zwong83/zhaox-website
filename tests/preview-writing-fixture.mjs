import fs from 'node:fs';
import http from 'node:http';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadWritingModule } from './writing-render-helper.mjs';
import { article } from './writing-fixtures.mjs';

// Isolated loopback preview: exercises the real renderer without publishing test content.
const { ArticleDocument } = await loadWritingModule('src/components/writing/article-document.tsx');
const fixture = article({
  title: 'Synthetic article layout check',
  sections: [{ id: 'long-content', title: 'Long content', blocks: [
    { type: 'paragraph', text: 'unbrokenword'.repeat(40) },
    { type: 'code', language: 'typescript', code: `  const example = "${'long-value-'.repeat(70)}";\n  return example;` },
  ] }],
});
const chunks = '.next/static/chunks';
const globalStyles = fs.readdirSync(chunks).filter(name => name.endsWith('.css'))
  .map(name => fs.readFileSync(`${chunks}/${name}`, 'utf8')).join('\n');
const componentStyles = fs.readFileSync('src/components/writing/writing.module.css', 'utf8')
  .replace(/:global\(([^)]+)\)/g, '$1');
const html = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Isolated Writing fixture</title><style>${globalStyles}\n${componentStyles}</style><body><main class="interior-page"><div class="container-shell">${renderToStaticMarkup(React.createElement(ArticleDocument, {article: fixture}))}</div></main></body></html>`;
http.createServer((request, response) => {
  if (request.url !== '/') { response.writeHead(404); response.end(); return; }
  response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
  response.end(html);
}).listen(3001, '127.0.0.1', () => process.stdout.write('Writing fixture: http://127.0.0.1:3001\n'));

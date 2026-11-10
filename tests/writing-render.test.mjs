import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { article, catalogue } from './writing-fixtures.mjs';
import { loadWritingModule } from './writing-render-helper.mjs';
import { getPublishedArticles, toArticleSummary, writingFilterReducer } from '../src/lib/writing.ts';

const { ArticleDocument } = await loadWritingModule('src/components/writing/article-document.tsx');
const { WritingIndexView } = await loadWritingModule('src/components/writing/writing-index-view.tsx');
const render = (Component, props) => renderToStaticMarkup(createElement(Component, props));
const noop = () => {};

test('T05: real article renderer exposes metadata, stable TOC targets and return path', () => {
  const html = render(ArticleDocument, {article:article()});
  assert.match(html, /API boundaries/);
  assert.match(html, /Reliable services/);
  assert.match(html, /datetime="2026-11-09"/i);
  assert.match(html, /href="\/writing"/);
  for (const id of ['the-boundary','an-example']) {
    assert.match(html, new RegExp(`href="#${id}"`));
    assert.equal((html.match(new RegExp(`id="${id}"`,'g')) ?? []).length, 1);
  }
  assert.match(html, /<pre/);
  assert.match(html, /One responsibility/);
  assert.match(html, /  const boundary = true;\n  return boundary;/);
});

test('T06: paragraph, code and list content is escaped rather than rendered as markup', () => {
  const attack = '<script>alert(1)</script><img onerror="oops">';
  const fixture = article({sections:[{id:'safe-text',title:'Safety',blocks:[
    {type:'paragraph',text:attack}, {type:'code',language:'html',code:`  ${attack}\n  end`}, {type:'list',items:[attack]},
  ]}]});
  const html = render(ArticleDocument,{article:fixture});
  assert.doesNotMatch(html, /<script|<img/);
  assert.equal((html.match(/&lt;script&gt;/g) ?? []).length, 3);
  assert.match(html, /  &lt;script&gt;/);
  assert.match(html, /\n  end/);
});

test('T05: empty catalogue differs from a no-match result and exposes real recovery', () => {
  const articles = getPublishedArticles(catalogue()).map(toArticleSummary);
  const empty = render(WritingIndexView,{articles:[],filters:{query:'',topic:''},onFilterAction:noop});
  assert.match(empty,/No articles published yet/);
  assert.match(empty,/href="\/lab"/);
  const unmatched = render(WritingIndexView,{articles,filters:{query:'unmatched',topic:''},onFilterAction:noop});
  assert.match(unmatched,/No matching articles/);
  assert.match(unmatched,/Clear filters/);
  assert.match(unmatched,/0 articles/);
  assert.doesNotMatch(unmatched,/No articles published yet/);
  const listed = render(WritingIndexView,{articles,filters:{query:'API',topic:'Systems'},onFilterAction:noop});
  assert.match(listed,/2 articles/);
  assert.match(listed,/href="\/writing\/api-boundaries"/);
  assert.doesNotMatch(listed,/href="\/writing\/design-notes"/);
});

function elements(tree) {
  if (!tree || typeof tree !== 'object') return [];
  if (Array.isArray(tree)) return tree.flatMap(elements);
  return [tree, ...elements(tree.props?.children)];
}

test('T05: actual control callbacks dispatch query/topic/clear into the production reducer', () => {
  const articles = getPublishedArticles(catalogue()).map(toArticleSummary);
  let filters = {query:'',topic:''};
  const onFilterAction = action => { filters = writingFilterReducer(filters,action); };
  const view = () => elements(WritingIndexView({articles,filters,onFilterAction}));
  const input = view().find(element => element.type === 'input');
  assert.ok(input, 'search input is wired');
  input.props.onChange({target:{value:'API'}});
  const select = view().find(element => element.type === 'select');
  assert.ok(select,'topic select is wired');
  select.props.onChange({target:{value:'Systems'}});
  assert.deepEqual(filters,{query:'API',topic:'Systems'});
  const clear = view().find(element => element.type === 'button' && element.props.children === 'Clear filters');
  assert.ok(clear,'clear action is wired');
  clear.props.onClick();
  assert.deepEqual(filters,{query:'',topic:''});
  assert.match(render(WritingIndexView,{articles,filters,onFilterAction}),/3 articles/);
});

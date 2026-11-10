import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPublishedArticles } from '../src/lib/writing.ts';
import { catalogue } from './writing-fixtures.mjs';

test('T01: published selection excludes drafts and sorts date then slug without mutating input', () => {
  const input = catalogue();
  const original = structuredClone(input);
  assert.deepEqual(getPublishedArticles(input).map(item => item.slug), ['api-boundaries', 'cache-notes', 'design-notes']);
  assert.deepEqual(input, original);
  assert.deepEqual(getPublishedArticles([]), []);
});

import { validateArticles, toArticleSummary, filterArticles, findPublishedArticle, writingFilterReducer, initialWritingFilters } from '../src/lib/writing.ts';
import { article } from './writing-fixtures.mjs';

test('T01: public summaries are explicit projections, excluding body and status', () => {
  assert.deepEqual(Object.keys(toArticleSummary(article())).sort(), ['publishedAt','slug','summary','title','topics']);
});

for (const [label, edit] of [
  ['invalid slug', { slug: '../secret' }], ['uppercase slug', { slug: 'Draft' }], ['blank slug', { slug: '' }],
  ['blank title', { title: ' ' }], ['blank summary', { summary: '' }], ['blank topic', { topics: [' '] }],
  ['duplicate topic', { topics: ['API', 'API'] }], ['invalid status', { status: 'scheduled' }],
  ['non leap date', { publishedAt: '2026-02-29' }], ['overflow day', { publishedAt: '2026-02-30' }],
  ['wrong date format', { publishedAt: 'November 9, 2026' }], ['missing date', { publishedAt: '' }],
  ['no sections', { sections: [] }], ['bad section id', { sections: [{ id:'Has Spaces',title:'Title',blocks:[{type:'paragraph',text:'Body'}] }] }],
  ['no section title', { sections: [{ id:'one',title:' ',blocks:[{type:'paragraph',text:'Body'}] }] }],
  ['no blocks', { sections: [{ id:'one',title:'Title',blocks:[] }] }],
  ['empty paragraph', { sections: [{ id:'one',title:'Title',blocks:[{type:'paragraph',text:''}] }] }],
  ['empty code', { sections: [{ id:'one',title:'Title',blocks:[{type:'code',code:' ',language:'ts'}] }] }],
  ['empty list', { sections: [{ id:'one',title:'Title',blocks:[{type:'list',items:[]}] }] }],
  ['empty list item', { sections: [{ id:'one',title:'Title',blocks:[{type:'list',items:[' ']}] }] }],
  ['unknown block', { sections: [{ id:'one',title:'Title',blocks:[{type:'html',html:'<script>x</script>'}] }] }],
]) {
  test(`T02: rejects ${label} including drafts`, () => {
    assert.throws(() => validateArticles([article(edit)]), /Invalid article/);
    assert.throws(() => validateArticles([article({ ...edit, status: edit.status ?? 'draft' })]), /Invalid article/);
  });
}
test('T02: accepts leap day and rejects duplicate article/section identifiers', () => {
  assert.doesNotThrow(() => validateArticles([article({publishedAt:'2024-02-29'})]));
  assert.throws(() => validateArticles([article(),article()]), /Invalid article/);
  const duplicate = article(); duplicate.sections.push(structuredClone(duplicate.sections[0]));
  assert.throws(() => validateArticles([duplicate]), /Invalid article/);
});

test('T03: literal search, exact topic AND, blank query and no-results', () => {
  const summaries = getPublishedArticles(catalogue()).map(toArticleSummary);
  const slugs = (query, topic) => filterArticles(summaries, query, topic).map(item => item.slug);
  assert.deepEqual(slugs(' API ', 'Systems'), ['api-boundaries','cache-notes']);
  assert.deepEqual(slugs('api', 'Product'), []);
  assert.deepEqual(slugs('[x]', ''), ['design-notes']);
  assert.equal(slugs('   ', '').length, 3);
  assert.deepEqual(slugs('API', 'systems'), []);
  assert.deepEqual(slugs('.*', ''), []);
  assert.deepEqual(slugs('', 'Unknown'), []);
});

test('T03: actual filter state reducer updates controls and clear resets both', () => {
  const query = writingFilterReducer(initialWritingFilters, {type:'query',value:'API'});
  const selected = writingFilterReducer(query, {type:'topic',value:'Systems'});
  assert.deepEqual(selected, {query:'API',topic:'Systems'});
  assert.deepEqual(writingFilterReducer(selected, {type:'clear'}), initialWritingFilters);
  assert.deepEqual(initialWritingFilters, {query:'',topic:''});
});

test('T04: public detail selection preserves stable addresses and handles add/withdraw', () => {
  const input = catalogue();
  assert.equal(findPublishedArticle(input, 'draft-only'), undefined);
  assert.equal(findPublishedArticle(input, 'missing'), undefined);
  const before = findPublishedArticle(input, 'api-boundaries');
  const added = [...input, article({slug:'new-note'})];
  assert.deepEqual(findPublishedArticle(added,'api-boundaries'), before);
  assert.equal(findPublishedArticle(added,'new-note').slug, 'new-note');
  const withdrawn = input.map(item => item.slug === 'api-boundaries' ? {...item,status:'draft'} : item);
  assert.equal(findPublishedArticle(withdrawn,'api-boundaries'), undefined);
});

for (const slug of [123, null, undefined]) {
  test(`T02: rejects non-string slug ${String(slug)}`, () => assert.throws(() => validateArticles([article({slug})]), /Invalid article/));
}
for (const id of [123, null, undefined, 'main-content', 'site-navigation']) {
  test(`T02: rejects non-string or layout-reserved section ID ${String(id)}`, () => {
    assert.throws(() => validateArticles([article({sections:[{id,title:'Section',blocks:[{type:'paragraph',text:'Body'}]}]})]), /Invalid article/);
  });
}

test('T03: searchable fields form one literal text surface', () => {
  const summaries = getPublishedArticles(catalogue()).map(toArticleSummary);
  assert.deepEqual(filterArticles(summaries, 'boundaries Reliable', '').map(item => item.slug), ['api-boundaries']);
});

for (const [label, edit] of [
  ['topics', { topics: new Array(1) }],
  ['sections', { sections: new Array(1) }],
  ['blocks', { sections: [{ id: 'one', title: 'Title', blocks: new Array(1) }] }],
  ['list items', { sections: [{ id: 'one', title: 'Title', blocks: [{ type: 'list', items: new Array(1) }] }] }],
]) {
  test(`T02: rejects sparse ${label} in published articles and drafts`, () => {
    for (const status of ['published', 'draft']) {
      assert.throws(() => validateArticles([article({ ...edit, status })]), /Invalid article/);
    }
  });
}

test('T02: rejects a sparse catalogue and preserves empty topics as valid', () => {
  assert.throws(() => validateArticles(new Array(1)), /Invalid article/);
  assert.doesNotThrow(() => validateArticles([article({ topics: [] })]));
});

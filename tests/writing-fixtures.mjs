export function article(overrides = {}) {
  return {
    slug: 'api-boundaries', status: 'published', title: 'API boundaries', summary: 'Reliable services',
    topics: ['Systems', 'API'], publishedAt: '2026-11-09',
    sections: [
      { id: 'the-boundary', title: 'The boundary', blocks: [{ type: 'paragraph', text: 'A clear service responsibility.' }] },
      { id: 'an-example', title: 'An example', blocks: [{ type: 'code', language: 'typescript', code: '  const boundary = true;\n  return boundary;' }, { type: 'list', items: ['One responsibility', 'Explicit contracts'] }] },
    ],
    ...overrides,
  };
}
export function catalogue() {
  return [
    article({ slug: 'design-notes', title: 'Design notes', summary: 'Product flow [x]', topics: ['Product'], publishedAt: '2026-11-08' }),
    article({ slug: 'cache-notes', title: 'Cache notes', summary: 'API latency decisions', topics: ['Systems'] }),
    article({ slug: 'draft-only', status: 'draft', title: 'DRAFT-ONLY-WL-SENTINEL' }),
    article(),
  ];
}

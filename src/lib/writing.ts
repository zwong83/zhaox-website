export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; code: string; language: string }
  | { type: "list"; items: readonly string[] };

export type ArticleSection = { id: string; title: string; blocks: readonly ArticleBlock[] };
export type Article = {
  slug: string;
  status: "draft" | "published";
  title: string;
  summary: string;
  topics: readonly string[];
  publishedAt: string;
  sections: readonly ArticleSection[];
};
export type ArticleSummary = Pick<Article, "slug" | "title" | "summary" | "topics" | "publishedAt">;

const stableId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function invalidArticle(slug: string, field: string): never {
  throw new Error(`Invalid article "${slug}": ${field}`);
}

function requireText(value: unknown, slug: string, field: string): asserts value is string {
  if (typeof value !== "string" || !value.trim()) invalidArticle(slug, `${field} must contain text`);
}

function validateBlock(block: ArticleBlock, slug: string): void {
  if (!block || typeof block !== "object") invalidArticle(slug, "block must be an object");
  switch (block.type) {
    case "paragraph":
      requireText(block.text, slug, "paragraph");
      return;
    case "code":
      requireText(block.code, slug, "code");
      requireText(block.language, slug, "code language");
      return;
    case "list":
      if (!Array.isArray(block.items) || !block.items.length) invalidArticle(slug, "list must have items");
      for (const item of block.items) requireText(item, slug, "list item");
      return;
    default:
      invalidArticle(slug, "unsupported block type");
  }
}

export function validateArticles(articles: readonly Article[]): void {
  if (!Array.isArray(articles)) invalidArticle("catalogue", "expected an array");
  const slugs = new Set<string>();
  for (const article of articles) {
    if (!article || typeof article !== "object") invalidArticle("unknown", "expected an object");
    const slug = typeof article.slug === "string" ? article.slug : "unknown";
    if (typeof article.slug !== "string" || !stableId.test(article.slug) || slugs.has(article.slug)) invalidArticle(slug, "slug must be valid and unique");
    slugs.add(article.slug);
    if (article.status !== "published" && article.status !== "draft") invalidArticle(slug, "status must be published or draft");
    requireText(article.title, slug, "title");
    requireText(article.summary, slug, "summary");
    if (!Array.isArray(article.topics)) invalidArticle(slug, "topics must be an array");
    for (const topic of article.topics) requireText(topic, slug, "topic");
    if (new Set(article.topics).size !== article.topics.length) invalidArticle(slug, "topics must be unique");
    const date = new Date(`${article.publishedAt}T00:00:00.000Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== article.publishedAt) {
      invalidArticle(slug, "publishedAt must be a real YYYY-MM-DD calendar date");
    }
    if (!Array.isArray(article.sections) || !article.sections.length) invalidArticle(slug, "at least one section is required");
    const sectionIds = new Set<string>();
    for (const section of article.sections) {
      if (!section || typeof section !== "object" || typeof section.id !== "string" || !stableId.test(section.id) || ["main-content", "site-navigation"].includes(section.id) || sectionIds.has(section.id)) invalidArticle(slug, "section IDs must be valid and unique");
      sectionIds.add(section.id);
      requireText(section.title, slug, "section title");
      if (!Array.isArray(section.blocks) || !section.blocks.length) invalidArticle(slug, "section needs at least one block");
      for (const block of section.blocks) validateBlock(block, slug);
    }
  }
}

export function getPublishedArticles(articles: readonly Article[]): Article[] {
  validateArticles(articles);
  return articles.filter((article) => article.status === "published").sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug),
  );
}

export function toArticleSummary({ slug, title, summary, topics, publishedAt }: Article): ArticleSummary {
  return { slug, title, summary, topics: [...topics], publishedAt };
}

export function filterArticles(articles: readonly ArticleSummary[], query: string, topic: string): readonly ArticleSummary[] {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    const searchableText = [article.title, article.summary, ...article.topics].join(" ").toLowerCase();
    const matchesText = searchableText.includes(normalizedQuery);
    return matchesText && (!topic || article.topics.includes(topic));
  });
}

export function findPublishedArticle(articles: readonly Article[], slug: string): Article | undefined {
  return getPublishedArticles(articles).find((article) => article.slug === slug);
}

export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

export type WritingFilters = { query: string; topic: string };
export type WritingFilterAction = { type: "query"; value: string } | { type: "topic"; value: string } | { type: "clear" };
export const initialWritingFilters: WritingFilters = { query: "", topic: "" };

export function writingFilterReducer(state: WritingFilters, action: WritingFilterAction): WritingFilters {
  switch (action.type) {
    case "query": return { ...state, query: action.value };
    case "topic": return { ...state, topic: action.value };
    case "clear": return { ...initialWritingFilters };
  }
}

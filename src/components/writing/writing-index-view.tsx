import Link from "next/link";
import { filterArticles, formatArticleDate, type ArticleSummary, type WritingFilters, type WritingFilterAction } from "@/lib/writing";
import styles from "./writing.module.css";

export type WritingIndexViewProps = {
  articles: readonly ArticleSummary[];
  filters: WritingFilters;
  onFilterAction: (action: WritingFilterAction) => void;
};

export function WritingIndexView({ articles, filters, onFilterAction }: WritingIndexViewProps) {
  const topics = [...new Set(articles.flatMap((article) => article.topics))].sort();
  const results = filterArticles(articles, filters.query, filters.topic);
  const hasFilters = Boolean(filters.query || filters.topic);

  return (
    <div className={styles.index}>
      <div className={styles.filters} role="search" aria-label="Search writing">
        <div className={styles.searchControl}>
          <label htmlFor="writing-search">Search notes</label>
          <div className={styles.searchInput}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <input id="writing-search" type="search" placeholder="A thought, a topic, a question…" value={filters.query} onChange={(event) => onFilterAction({ type: "query", value: event.target.value })} autoComplete="off" />
          </div>
        </div>
        <div className={styles.topicControl}>
          <label htmlFor="writing-topic">Topic</label>
          <select id="writing-topic" value={filters.topic} onChange={(event) => onFilterAction({ type: "topic", value: event.target.value })}>
            <option value="">All topics</option>
            {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
          </select>
        </div>
      </div>
      <div className={styles.resultBar}>
        <p role="status" aria-live="polite">{results.length} {results.length === 1 ? "article" : "articles"}</p>
        <button type="button" className={styles.clearButton} onClick={() => onFilterAction({ type: "clear" })} disabled={!hasFilters}>Clear filters</button>
      </div>
      {articles.length === 0 ? (
        <div className={styles.empty} data-reveal="">
          <div className={styles.emptyMark} aria-hidden="true"><span /><span /><span /></div>
          <p className="eyebrow">A space for considered ideas</p>
          <h2>No articles published yet</h2>
          <p>Notes on product engineering, backend systems, and the decisions in between will appear here when they’re ready to share.</p>
          <Link className="button-link button-link--secondary" href="/lab">Explore the Lab <span aria-hidden="true">↗</span></Link>
        </div>
      ) : results.length === 0 ? (
        <div className={styles.noResults}>
          <h2>No matching articles</h2>
          <p>Try another phrase or clear the filters to see every published note.</p>
          <button type="button" className="button-link button-link--secondary" onClick={() => onFilterAction({ type: "clear" })}>Clear filters</button>
        </div>
      ) : (
        <ul className={styles.articleList} aria-label="Published articles">
          {results.map((article, index) => (
            <li key={article.slug} data-reveal="">
              <span className={styles.articleNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><div className={styles.listMetadata}><time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time><span>{article.topics.join(" · ")}</span></div>
                <h2><Link href={`/writing/${article.slug}`}>{article.title}<span aria-hidden="true">↗</span></Link></h2>
                <p>{article.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

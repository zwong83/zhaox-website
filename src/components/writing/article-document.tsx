import Link from "next/link";
import { formatArticleDate, type Article } from "@/lib/writing";
import styles from "./writing.module.css";

export function ArticleDocument({ article }: { article: Article }) {
  return (
    <article className={styles.document}>
      <Link className={styles.backLink} href="/writing"><span aria-hidden="true">←</span> All writing</Link>
      <header className={styles.articleHeader}>
        <p className="eyebrow">Writing / Engineering notes</p>
        <h1>{article.title}</h1>
        <p className={styles.articleSummary}>{article.summary}</p>
        <div className={styles.articleMetadata}>
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
          <span aria-hidden="true">/</span>
          <ul aria-label="Topics">{article.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </header>
      <div className={styles.readingLayout}>
        <nav className={styles.toc} aria-label="On this page">
          <p className="eyebrow">On this page</p>
          <ol>{article.sections.map((section, index) => (
            <li key={section.id}><a href={`#${section.id}`}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>
          ))}</ol>
        </nav>
        <div className={styles.prose}>
          {article.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              {section.blocks.map((block, index) => {
                switch (block.type) {
                  case "paragraph": return <p key={index}>{block.text}</p>;
                  case "list": return <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>;
                  case "code": return <div className={styles.codeBlock} key={index}><div className={styles.codeLabel}>{block.language}</div><pre tabIndex={0} aria-label={`${block.language} code example`}><code>{block.code}</code></pre></div>;
                }
              })}
            </section>
          ))}
        </div>
      </div>
      <footer className={styles.articleEnd}><span>End of note</span><Link className="text-link" href="/writing">Back to all writing</Link></footer>
    </article>
  );
}

import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { WritingIndex } from "@/components/writing/writing-index";
import { getWritingArticles } from "@/content/writing";
import { toArticleSummary } from "@/lib/writing";
import styles from "@/components/writing/writing.module.css";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on product engineering, backend systems, and the decisions in between.",
};

export default function WritingPage() {
  const summaries = getWritingArticles().map(toArticleSummary);
  return (
    <Section className="interior-page" aria-labelledby="writing-title">
      <header className={styles.hero}>
        <div><p className="eyebrow">Writing / Field notes</p>
          <h1 id="writing-title">Thoughts,<br /><span className="gradient-text">made clear.</span></h1>
          <p className={styles.heroDescription}>A space for the ideas behind the work. Product thinking, engineering decisions, and the systems that connect them.</p>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <svg viewBox="0 0 160 160" fill="none">
            <path d="m47 35 70 12-12 99-70-12Z" fill="#11162b" stroke="#4c4f7c" />
            <path d="m57 24 70 12-12 99-70-12Z" fill="#14172c" stroke="#8272bd" />
            <path d="m65 16 70 12-12 99-70-12Z" fill="#1b1c36" stroke="#b49af8" />
            <path d="m78 43 37 6m-39 8 37 6m-39 8 27 5m-29 10 30 5" stroke="#b8a5ef" strokeLinecap="round" />
            <path d="m90 91 8-8m-3-1 4 1-1 4" stroke="#67e8f9" strokeLinecap="round" />
            <circle cx="25" cy="55" r="2" fill="#a78bfa" /><circle cx="135" cy="137" r="2" fill="#67e8f9" />
          </svg>
        </div>
      </header>
      <WritingIndex articles={summaries} />
    </Section>
  );
}

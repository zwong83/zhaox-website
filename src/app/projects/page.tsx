import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { publishedProjectCaseStudies } from "@/content/projects";
import styles from "./projects.module.css";

const description = "Engineering case studies from ZhaoX., covering product problems, personal contributions, design trade-offs, and outcomes.";

export const metadata: Metadata = { title: "Projects", description };

export default function Projects() {
  return (
    <Section className="interior-page" aria-labelledby="projects-title">
      <p className="eyebrow">Portfolio</p>
      <h1 id="projects-title">Projects</h1>
      <p className="intro-description">The product problems, engineering decisions, and outcomes behind my work.</p>
      {publishedProjectCaseStudies.length ? (
        <ul className={styles.caseList} aria-label="Published case studies">
          {publishedProjectCaseStudies.map(({ slug, title, summary, topics }) => (
            <li key={slug} className={styles.caseCard}>
              <h2><Link href={`/projects/${slug}`}>{title}</Link></h2>
              <p>{summary}</p>
              {topics.length > 0 && <p className={styles.topics}>{topics.join(" · ")}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-panel">
          <p className="eyebrow"><span className="signal-dot" aria-hidden="true" /> Case studies</p>
          <h2>No case studies yet</h2>
          <p>When a project is ready to share, I’ll write about the problem, my contribution, and the trade-offs behind the result.</p>
          <ButtonLink href="/about" variant="secondary">About my work</ButtonLink>
        </div>
      )}
    </Section>
  );
}

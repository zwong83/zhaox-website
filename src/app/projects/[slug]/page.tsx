import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { caseStudySections, publishedProjectCaseStudies } from "@/content/projects";
import styles from "../projects.module.css";

type CaseStudyProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjectCaseStudies.map(({ slug }) => ({ slug }));
}

async function readCaseStudy(params: CaseStudyProps["params"]) {
  const { slug } = await params;
  const caseStudy = publishedProjectCaseStudies.find((study) => study.slug === slug);
  if (!caseStudy) notFound();
  return caseStudy;
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { title, summary } = await readCaseStudy(params);
  return { title, description: summary };
}

export default async function CaseStudy({ params }: CaseStudyProps) {
  const { title, summary, topics, sections } = await readCaseStudy(params);

  return (
    <article className="interior-page" aria-labelledby="case-study-title">
      <Container className={styles.caseStudy}>
        <nav aria-label="Breadcrumb">
          <Link className="text-link" href="/projects">All projects</Link>
        </nav>
        <header className={styles.caseHeader}>
          <p className="eyebrow">Case study</p>
          <h1 id="case-study-title">{title}</h1>
          <p className="intro-description">{summary}</p>
          {topics.length > 0 && <p className={styles.topics}>{topics.join(" · ")}</p>}
        </header>
        {caseStudySections.map(({ id, title }) => (
          <section className={styles.caseSection} key={id} aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            {sections[id].map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </section>
        ))}
      </Container>
    </article>
  );
}

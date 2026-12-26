import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Workbench } from "@/components/lab/workbench";
import { SignalField } from "@/components/lab/signal-field";
import { SystemSketch } from "@/components/lab/system-sketch";
import { experiments } from "@/content/lab";
import styles from "../lab.module.css";

type ExperimentProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return experiments.map(({slug})=>({slug})); }

async function readExperiment(params: ExperimentProps["params"]) {
  const { slug } = await params;
  const experiment = experiments.find(experiment=>experiment.slug===slug);
  if (!experiment) notFound();
  return experiment;
}

export async function generateMetadata({ params }: ExperimentProps): Promise<Metadata> {
  const experiment = await readExperiment(params);
  return { title: `${experiment.title} — Lab`, description: experiment.description };
}

export default async function ExperimentPage({ params }: ExperimentProps) {
  const experiment = await readExperiment(params);
  return <article className={styles.experimentPage} aria-labelledby="experiment-title">
    <Container>
      <nav aria-label="Breadcrumb"><Link className="text-link" href="/lab">← All experiments</Link></nav>
      <header className={styles.experimentHeader}>
        <p className="eyebrow">Experiment {experiment.number} / {experiment.category}</p>
        <h1 id="experiment-title"><span className="gradient-text">{experiment.title}.</span></h1>
        <p className="intro-description">{experiment.description}</p>
      </header>
      {experiment.slug === "signal-field" ? <SignalField /> : experiment.slug === "system-sketch" ? <SystemSketch /> : <Workbench key={experiment.slug} kind={experiment.slug} />}
      <p className={styles.labNote}><span className="signal-dot" aria-hidden="true" />{experiment.note}</p>
    </Container>
  </article>;
}

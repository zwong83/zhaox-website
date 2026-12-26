import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { HoverSurface } from "@/components/ui/hover-surface";
import { LabArtwork } from "@/components/lab/lab-artwork";
import { experiments } from "@/content/lab";
import styles from "./lab.module.css";

export const metadata: Metadata = { title: "Lab", description: "Small, interactive experiments in creative coding and systems thinking. Explore ZhaoX.’s browser-based lab." };

export default function LabPage() {
  return <div className="interior-page">
    <Section aria-labelledby="lab-title">
      <div className={styles.introRow}>
        <div><p className="eyebrow">The lab / A space to explore</p><h1 id="lab-title">Curiosity,<br /><span className="gradient-text">made interactive.</span></h1></div>
        <p className={styles.introNote}>Small experiments at the intersection of code, design, and systems. Open one. Change something. See what happens.</p>
      </div>
      <ul className={styles.catalog} aria-label="Interactive experiments">
        {experiments.map(experiment=><li key={experiment.slug} data-reveal="">
          <HoverSurface className={styles.hoverCard}>
          <Link href={`/lab/${experiment.slug}`} className={styles.experimentCard}>
            <div className={styles.cardVisual}><span>{experiment.number} / EXPERIMENT</span><LabArtwork kind={experiment.slug} /><span className={styles.visualLabel}>{experiment.category}</span></div>
            <div className={styles.cardCopy}><div className={styles.cardTitle}><h2>{experiment.title}</h2><span aria-hidden="true">↗</span></div><p>{experiment.summary}</p><span className={styles.cardAction}>Open experiment <span aria-hidden="true">→</span></span></div>
          </Link>
          </HoverSurface>
        </li>)}
      </ul>
      <p className={styles.labNote}><span className="signal-dot" aria-hidden="true" />Built to explore. These are local browser experiments, with no connected services or collected inputs.</p>
    </Section>
  </div>;
}

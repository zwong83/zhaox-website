import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { HoverSurface } from "@/components/ui/hover-surface";
import { publishedProjectCaseStudies } from "@/content/projects";
import { LabArtwork } from "@/components/lab/lab-artwork";
import styles from "@/app/projects/projects.module.css";

export function FeaturedProject() {
  const project = publishedProjectCaseStudies.find(study => study.slug === "zhaox");
  if (!project) return null;
  return <HoverSurface className={styles.feature}>
    <div className={styles.cover} aria-hidden="true">
      <LabArtwork kind="signal-field" />
      <Image width={144} height={144} src="/brand/zhaox-mark.svg" alt="" />
    </div>
    <div className={styles.copy}>
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <p className={styles.topics}>{project.topics.join(" · ")}</p>
      <ButtonLink href={"/projects/" + project.slug}>Read the case study</ButtonLink>
    </div>
  </HoverSurface>;
}

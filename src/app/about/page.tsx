import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { HoverSurface } from "@/components/ui/hover-surface";
import { profile } from "@/content/profile";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About", description: profile.summary };

export default function About() {
  return (
    <Section className="interior-page" aria-labelledby="about-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className="eyebrow">About / {profile.role}</p>
          <h1 id="about-title">Hi, I’m <span className="gradient-text">{profile.fullName}</span></h1>
          <p className="intro-description">{profile.summary}</p>
          <ul className={styles.focus} aria-label="Engineering focus areas">
            {profile.focusAreas.map(({ title }) => <li key={title}>{title}</li>)}
          </ul>
          <ButtonLink href="/projects" variant="secondary">View projects</ButtonLink>
        </div>
        <HoverSurface className={styles.approach} role="region" aria-labelledby="approach-title">
          <p className="eyebrow">From product to system</p>
          <h2 id="approach-title">How I approach a product</h2>
          <ol>
            {profile.approach.map(({ title, description }, index) => (
              <li key={title}>
                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </HoverSurface>
      </div>
    </Section>
  );
}

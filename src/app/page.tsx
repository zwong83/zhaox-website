import Link from "next/link";
import { HeroArtwork } from "@/components/sections/hero-artwork";
import { Lifecycle } from "@/components/sections/product-explorer";
import { FeaturedProject } from "@/components/sections/featured-project";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import styles from "./home.module.css";

const capabilities = [
  { title: "Full-stack", href: "/projects/zhaox", detail: "Product engineering", path: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" },
  { title: "Backend", href: "/lab/api-playground", detail: "APIs & data", path: "M5 4h14v6H5zM5 14h14v6H5zM8 7h.01M8 17h.01m3-10h5m-5 10h5" },
  { title: "Systems", href: "/lab/system-sketch", detail: "Architecture & design", path: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" },
  { title: "Product", href: "/lab/product-builder", detail: "Ideas into experiences", path: "M9 18h6m-5 3h4M8 14a7 7 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z" },
];

export default function Home() {
  return (
    <div className={styles.home} data-brand-home="">
      <Section aria-labelledby="home-title">
        <div className={styles.hero}>
          <HeroArtwork className={styles.artwork} />
          <div className={styles.copy}>
            <p className={`eyebrow ${styles.kicker}`}>Software <span>·</span> AI <span>·</span> Products <span>·</span> Creative tech</p>
            <h1 id="home-title" className={styles.title}>
              Turning ideas into<br />
              <span className="gradient-text">intelligent products.</span>
            </h1>
            <p className={styles.description}>Hi, I’m Wong Zhao Xuan, a full-stack software engineer. I turn user needs into working software, from the first screen to the APIs, data and AI behind it.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/projects">Explore my work</ButtonLink>
              <ButtonLink href="/lab" variant="secondary">Try the Lab</ButtonLink>
            </div>
          </div>
          <ul className={styles.capabilities} aria-label="Engineering capabilities" data-reveal="">
            {capabilities.map(({ title, detail, path, href }) => (
              <li key={title}><Link href={href}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={path} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div><strong>{title}</strong><span>{detail}</span></div>
              </Link></li>
            ))}
          </ul>
        </div>
      </Section>
      <Section className={styles.focus} aria-labelledby="focus-title" id="lifecycle">
        <div className={styles.focusIntro}>
          <div><p className="eyebrow">01 / Product lifecycle</p>
            <h2 className={styles.focusHeading} id="focus-title">From idea <span className="gradient-text">to production.</span></h2>
          </div>
          <p className={styles.focusDescription}>Choose a stage to see how I built ZhaoX and what I’d test next.</p>
        </div>
        <Lifecycle />
      </Section>
      <Section className={styles.focus} aria-label="Featured project">
        <p className="eyebrow">02 / Featured project</p>
        <FeaturedProject />
      </Section>
      <Section className={styles.focus} aria-label="Get in touch">
        <div className={styles.focusIntro}>
          <div><p className="eyebrow">03 / Contact</p>
            <h2 className={styles.focusHeading}>Have a product in mind?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">Let’s connect</ButtonLink>
            <ButtonLink href="/expertise" variant="secondary">Explore my expertise</ButtonLink>
          </div>
        </div>
      </Section>
    </div>
  );
}

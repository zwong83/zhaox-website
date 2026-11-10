import { HeroArtwork } from "@/components/sections/hero-artwork";
import { ScrollLightTrail } from "@/components/sections/scroll-light-trail";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/profile";
import { getPublicResume } from "@/lib/public-resume";
import styles from "./home.module.css";

const capabilities = [
  { title: "Full-stack", detail: "Product engineering", path: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" },
  { title: "Backend", detail: "APIs & data", path: "M5 4h14v6H5zM5 14h14v6H5zM8 7h.01M8 17h.01m3-10h5m-5 10h5" },
  { title: "Systems", detail: "Architecture & design", path: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" },
  { title: "Product", detail: "Ideas into experiences", path: "M9 18h6m-5 3h4M8 14a7 7 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z" },
];

export default function Home() {
  const resume = getPublicResume();

  return (
    <div className={styles.home} data-brand-home="">
      <Section aria-labelledby="home-title">
        <div className={styles.hero}>
          <HeroArtwork className={styles.artwork} />
          <div className={styles.copy}>
            <p className={`eyebrow ${styles.kicker}`}>Software <span>·</span> AI <span>·</span> Products <span>·</span> Creative tech</p>
            <h1 id="home-title" className={styles.title}>
              Engineering the Future<br />
              with <span className="gradient-text">Technology and AI.</span>
            </h1>
            <p className={styles.description}>Hi, I’m ZhaoX. A full-stack software engineer with a product perspective — connecting thoughtful experiences to the systems behind them.</p>
            <div className="flex flex-wrap gap-3">
              {resume && <a className="button-link button-link--primary" href={resume.href} download={resume.filename}>Download résumé <span aria-hidden="true">↓</span></a>}
              <ButtonLink href="/about" variant={resume ? "secondary" : "primary"}>About me</ButtonLink>
              {!resume && <ButtonLink href="/contact" variant="secondary">Let’s connect</ButtonLink>}
            </div>
            {!resume && <p className={styles.availability}>Résumé download is currently unavailable.</p>}
          </div>
          <ul className={styles.capabilities} aria-label="Engineering capabilities">
            {capabilities.map(({ title, detail, path }) => (
              <li key={title}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={path} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div><strong>{title}</strong><span>{detail}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section className={styles.focus} aria-labelledby="focus-title">
        <div className={styles.focusIntro}>
          <div><p className="eyebrow">01 / Engineering focus</p>
          <h2 className={styles.focusHeading} id="focus-title">From the first idea.<br /><span>To the system behind it.</span></h2></div>
          <p className={styles.focusDescription}>{profile.summary}</p>
        </div>
        <ScrollLightTrail>
        <ul className={styles.focusList}>
          {profile.focusAreas.map(({ title, description }, index) => (
            <li key={title}>
              <span className={styles.focusIndex} aria-hidden="true">0{index + 1} /</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
        </ScrollLightTrail>
      </Section>
    </div>
  );
}

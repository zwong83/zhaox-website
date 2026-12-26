import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { HoverSurface } from "@/components/ui/hover-surface";
import { ButtonLink } from "@/components/ui/button-link";
import { Wordmark } from "@/components/layout/wordmark";
import { HeroArtwork } from "@/components/sections/hero-artwork";
import styles from "./brand.module.css";

export const metadata: Metadata = { title: "Brand identity", description: "ZhaoX. — a Futuristic AI identity. Light, intelligence, and product engineering." };

const colors = [
  { name: "Brand gradient", value: "#7C3AED → #3B82F6", background: "var(--brand-gradient)" },
  { name: "Primary", value: "#6366F1", background: "#6366f1" },
  { name: "Technology", value: "#06B6D4", background: "#06b6d4" },
  { name: "AI accent", value: "#22D3EE", background: "#22d3ee" },
  { name: "Background", value: "#0B0F19", background: "#0b0f19" },
  { name: "Surface", value: "#111827", background: "#111827" },
  { name: "Elevated", value: "#1F2937", background: "#1f2937" },
  { name: "Border", value: "#334155", background: "#334155" },
  { name: "Text", value: "#E5E7EB", background: "#e5e7eb" },
];

export default function BrandPage() {
  return (
    <div className="interior-page">
      <Section aria-labelledby="brand-title">
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">ZhaoX. / Visual identity</p>
            <h1 id="brand-title">An idea.<br /><span className="gradient-text">A future in motion.</span></h1>
            <p className="intro-description">Futuristic AI, grounded in thoughtful engineering. A signature X, electric light, and a quiet canvas for ideas that become products.</p>
            <ButtonLink href="/">Explore the homepage</ButtonLink>
          </div>
          <HeroArtwork className={styles.heroArtwork} />
        </div>
      </Section>
      <Section className={styles.section} aria-labelledby="logo-title">
        <div className={styles.sectionTitle}><p className="eyebrow">01 / Identity</p><h2 id="logo-title">One mark. Infinite possibility.</h2></div>
        <div className={styles.logoGrid}>
          <HoverSurface className={styles.logoPanel}><Image src="/brand/zhaox-mark.svg" width={90} height={90} alt="ZhaoX. crossing ribbon X symbol" /><p>X mark<span>The intersection of product and engineering.</span></p><a className="text-link" href="/brand/zhaox-mark.svg" download>Download SVG</a></HoverSurface>
          <HoverSurface className={`${styles.logoPanel} ${styles.wordmarkPanel}`}><Wordmark /><p>Primary wordmark<span>Engineering the future, one idea at a time.</span></p></HoverSurface>
          <HoverSurface className={styles.logoPanel}><Image src="/brand/zhaox-icon.svg" width={90} height={90} alt="ZhaoX. app icon on a dark rounded square" /><p>App icon<span>A distinct signature, even at the smallest scale.</span></p><a className="text-link" href="/brand/zhaox-icon.svg" download>Download SVG</a></HoverSurface>
        </div>
      </Section>
      <Section className={styles.section} aria-labelledby="palette-title">
        <div className={styles.sectionTitle}><p className="eyebrow">02 / Color system</p><h2 id="palette-title">Electric accents. Deep foundations.</h2></div>
        <ul className={styles.palette}>{colors.map(color => <li key={color.name}><div className={styles.swatch} style={{ background: color.background }} /><strong>{color.name}</strong><span>{color.value}</span></li>)}</ul>
      </Section>
      <Section className={styles.section} aria-labelledby="type-title">
        <div className={styles.sectionTitle}><p className="eyebrow">03 / Typography</p><h2 id="type-title">Human clarity. Technical precision.</h2></div>
        <div className={styles.typeGrid}>
          <div className={styles.typePanel}><span className={styles.specimen}>Aa</span><h3>Inter <span>/ Primary</span></h3><p>Clean, modern, and highly readable.</p><div className={styles.alphabet}>Aa Bb Cc Dd Ee Ff Gg<br />0123456789</div></div>
          <div className={`${styles.typePanel} ${styles.mono}`}><span className={`${styles.specimen} gradient-text`}>Aa</span><h3>JetBrains Mono <span>/ Technical</span></h3><p>Code, labels, and the details that matter.</p><div className={styles.alphabet}>Aa Bb Cc Dd Ee Ff Gg<br />0123456789</div></div>
        </div>
      </Section>
      <Section className={styles.section} aria-labelledby="applications-title">
        <div className={styles.sectionTitle}><p className="eyebrow">04 / In the world</p><h2 id="applications-title">A connected brand experience.</h2></div>
        <div className={styles.applicationGrid}>
          <div className={styles.brandCard}><span className={styles.brandSculpture} aria-hidden="true">X</span><div><Wordmark /><p>Engineering the future,<br />one idea at a time.</p><span>SOFTWARE · AI · PRODUCTS</span></div></div>
          <div className={styles.avatar}>
            <Image className={styles.avatarImage} src="/brand/zhaox-ai-avatar.jpg" alt="Wong Zhao Xuan’s digital face avatar with cyan and violet light" width={160} height={160} />
            <p>Social avatar</p>
            <a className="text-link" href="/brand/zhaox-ai-avatar.jpg" download="ZhaoX-Social-Avatar.jpg">Download JPG</a>
          </div>
          <div className={styles.terminal}><div className={styles.terminalBar}><span aria-hidden="true">● ● ●</span> zhaox / identity.ts</div><pre><code><span className={styles.purple}>const</span>{" brand = {\n  name: "}<span className={styles.yellow}>&quot;ZhaoX.&quot;</span>{",\n  perspective: "}<span className={styles.yellow}>&quot;Product&quot;</span>{",\n  craft: [\n    "}<span className={styles.cyan}>&quot;Software&quot;</span>{",\n    "}<span className={styles.cyan}>&quot;Systems&quot;</span>{",\n    "}<span className={styles.cyan}>&quot;Experiences&quot;</span>{"\n  ]\n};"}</code></pre></div>
        </div>
      </Section>
    </div>
  );
}

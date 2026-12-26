import { ExpertiseMap } from "@/components/sections/product-explorer";
import { Section } from "@/components/ui/section";

export const metadata = { title: "Expertise", description: "Explore Wong Zhao Xuan’s product decisions and try the engineering behind them." };

export default function Expertise() {
  return <Section className="interior-page">
    <p className="eyebrow">Expertise / Interactive map</p>
    <h1>From product to <span className="gradient-text">code.</span></h1>
    <p className="intro-description">Pick a discipline to see a decision I made and try it for yourself.</p>
    <ExpertiseMap />
  </Section>;
}

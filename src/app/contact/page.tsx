import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Section className="interior-page" aria-labelledby="contact-title">
      <p className="eyebrow">ZhaoX. / Contact</p>
      <h1 id="contact-title">Get in touch</h1>
      <p className="intro-description">Public contact details will be added here.</p>
      <ButtonLink href="/about" variant="secondary">About me</ButtonLink>
    </Section>
  );
}

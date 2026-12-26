import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { getPublicResume } from "@/lib/public-resume";

export const metadata = { title: "Contact" };

export default function Contact() {
  const resume = getPublicResume();
  return (
    <Section className="interior-page" aria-labelledby="contact-title">
      <p className="eyebrow">Contact / {profile.fullName}</p>
      <h1 id="contact-title">Let’s <span className="gradient-text">connect.</span></h1>
      <p className="intro-description">Working on a product or looking for a full-stack engineer? Tell me who it’s for and what you’re trying to solve.</p>
      <div className="flex flex-wrap gap-3">
        <a className="button-link button-link--primary" href={"mailto:" + profile.email}>{profile.email} ↗</a>
        <ButtonLink href={profile.linkedin} variant="secondary">LinkedIn</ButtonLink>
        <ButtonLink href={profile.github} variant="secondary">GitHub</ButtonLink>
        {resume && <a className="button-link button-link--secondary" href={resume.href} download={resume.filename}>Download résumé ↓</a>}
      </div>
    </Section>
  );
}

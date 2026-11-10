export const caseStudySections = [
  { id: "problem", title: "Problem" },
  { id: "contribution", title: "My contribution" },
  { id: "design-tradeoffs", title: "Design trade-offs" },
  { id: "outcome", title: "Outcome" },
] as const;

type SectionId = (typeof caseStudySections)[number]["id"];
type Paragraphs = readonly [string, ...string[]];

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  topics: readonly string[];
  sections: Readonly<Record<SectionId, Paragraphs>>;
};

export const publishedProjectCaseStudies: readonly ProjectCaseStudy[] = [];

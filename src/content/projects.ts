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

export const publishedProjectCaseStudies: readonly ProjectCaseStudy[] = [
  {
    slug: "zhaox",
    title: "ZhaoX as a product",
    summary: "How I turned a personal introduction into a working demo of my engineering decisions.",
    topics: ["Next.js", "TypeScript", "Canvas", "Interaction design"],
    sections: {
      problem: [
        "A list of technologies tells a visitor very little about how I use them. Someone assessing my work needs a quick overview and a way to dig into a specific decision.",
        "I set a simple constraint for the homepage. A visitor should be able to reach the project index or a working experiment collection without reading my biography first.",
      ],
      contribution: [
        "I organised the experience around two paths. Projects explains the decisions. The Lab lets visitors change an input and inspect the result. The expertise map connects the two.",
        "For example, selecting Systems leads to a cache simulator. You can update a record, read it again and see when the old value is served. That makes the cost of a longer cache lifetime visible.",
      ],
      "design-tradeoffs": [
        "Next.js builds public pages from typed content. This keeps the draft filter on the server. Editing an article requires a new build, which suits a small portfolio.",
        "I separated the canvas from the text and links. The portrait reacts to a pointer, but the navigation works with touch or a keyboard. A shared pause control stops decorative motion across pages.",
        "The experiments run on sample data in the browser. This makes examples repeatable, but their timing illustrates a model and cannot predict production performance.",
      ],
      outcome: [
        "A visitor can now follow a request, change a cache policy and inspect an API response without an account.",
        "The next step is a usability test. I’d ask a visitor to find one engineering decision and explain the trade-off in their own words. I’d record where they hesitate before changing the navigation again.",
      ],
    },
  },
];

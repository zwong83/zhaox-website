import "server-only";
import { findPublishedArticle, getPublishedArticles, type Article } from "@/lib/writing";

// Publication requires the owner's content review. Drafts stay behind this server boundary.
const articles: readonly Article[] = [
  {
    slug: "designing-zhaox",
    status: "draft",
    title: "Designing ZhaoX. around product intent",
    summary: "Notes on connecting a recruiter-first profile to a Futuristic AI visual identity.",
    topics: ["Product engineering", "Design systems"],
    publishedAt: "2026-11-09",
    sections: [
      {
        id: "the-product-intent",
        title: "Start with the product intent",
        blocks: [{ type: "paragraph", text: "The current site introduces a full-stack software engineer with a product perspective. Its résumé action depends on an approved public PDF, and its Projects page stays empty until real case studies are available." }],
      },
      {
        id: "a-shared-visual-language",
        title: "A shared visual language",
        blocks: [{ type: "paragraph", text: "The interface uses locally bundled Inter and JetBrains Mono, a dark foundation, a crossing-ribbon X, and violet-to-blue light. The hero artwork is a local decorative image; its heading and actions remain HTML." }],
      },
      {
        id: "review-before-publishing",
        title: "Review before publishing",
        blocks: [{ type: "paragraph", text: "This draft is an internal maintenance example, not a published personal article. DRAFT-ONLY-WL-SENTINEL marks the content boundary for local verification." }],
      },
    ],
  },
];

export function getWritingArticles() {
  return getPublishedArticles(articles);
}

export function getWritingArticle(slug: string) {
  return findPublishedArticle(articles, slug);
}

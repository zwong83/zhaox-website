import "server-only";
import { findPublishedArticle, getPublishedArticles, type Article } from "@/lib/writing";

// Publication requires the owner's content review. Drafts stay behind this server boundary.
const articles: readonly Article[] = [
  {
    slug: "motion-controls",
    status: "published",
    title: "One pause button for the whole site",
    summary: "A CSS animation, a canvas and a mouse event all move differently. Here’s how ZhaoX gives a visitor one way to stop them.",
    topics: ["Accessibility", "React", "Canvas"],
    publishedAt: "2026-12-26",
    sections: [
      {
        id: "scope",
        title: "Give the control the right scope",
        blocks: [
          { type: "paragraph", text: "A button on a portrait suggests that it controls the portrait. Once particles also move behind an article, that button is in the wrong place. The header follows readers across the site, so it owns the visible control." },
          { type: "paragraph", text: "The Lab has a different contract. A visitor pressing Play in Signal field has asked to see an animation. That experiment starts still and keeps its own controls." },
        ],
      },
      {
        id: "preference",
        title: "Combine two independent preferences",
        blocks: [
          { type: "code", language: "ts", code: "const still = paused || reduced;" },
          { type: "paragraph", text: "The pause state belongs to the shared layout. The reduced motion value comes from the operating system. Keeping them separate means that switching off the system preference cannot undo a pause the reader chose." },
          { type: "paragraph", text: "CSS handles the gradients and entry transitions. Canvas needs a separate step. Its scheduler cancels the next frame when motion stops. Hiding the drawing alone would leave the browser doing work the visitor cannot see." },
        ],
      },
      {
        id: "checks",
        title: "Test a journey across pages",
        blocks: [
          { type: "list", items: ["Pause on Home, navigate to About, then return. The portrait should stay still.", "Change the system preference with the page open. Check both the gradient and the canvas.", "Use the keyboard to reach the Lab and start an experiment. Its own pause button should still work."] },
          { type: "paragraph", text: "A full reload starts a fresh visit. The manual setting lasts for navigation inside the site, and the device preference applies to every visit." },
        ],
      },
    ],
  },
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

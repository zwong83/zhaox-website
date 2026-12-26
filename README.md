# ZhaoX.

ZhaoX.'s personal engineering site, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The development and production server scripts bind to loopback.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
```

Use `npm start` to serve a completed build locally.

## Sprint 01 structure

- `src/app` contains the Home, Projects, Expertise, Writing, Lab, About, Brand and Contact routes, root layout, favicon, and design tokens.
- `src/components/layout` contains the shared header, footer, and responsive navigation.
- `src/components/ui` contains reusable Container, Section, and ButtonLink components.
- `src/content/profile.ts` contains the profile and engineering focus copy.

Home connects to case studies and interactive demos. The six-step lifecycle and the expertise map use `src/components/sections/product-explorer.tsx`. Contact links live in `src/content/profile.ts`.

Ask ZhaoX ranks curated answers locally using TF-IDF and cosine similarity. Edit the examples, sources and product templates in `src/lib/portfolio-search.ts`. Questions stay in memory in the current tab. The assistant uses no remote model or API key.

The navigation supports keyboard activation, Escape to close on mobile, and a visible current-page state. For a responsive check, open the home page at 375, 768, and 1440 CSS pixels. Verify that the page fits without horizontal scrolling and that each navigation link opens its route.

## Sprint 02 homepage

The homepage uses the owner's approved AI avatar (`public/brand/zhaox-ai-avatar.jpg`) in place of the original floating X. The supplied image is rendered with Next.js Image and blended into the dark canvas. It remains visible without JavaScript or Canvas support. The wordmark and existing brand assets remain separately maintained on `/brand`.

The avatar has gentle floating and pointer-driven tilt, with a Canvas particle wave behind it. This is an animated image, not a rotatable 3D head model. One shared motion controller manages the avatar and Canvas: pause/resume, reduced-motion preferences, offscreen suspension, and hidden-page suspension. Rendering is capped at 30 updates/sec and Canvas DPR 1.75. Mobile stacks the avatar below the copy. Run `node --test tests/hero-motion.test.mjs` for scheduler and geometry checks. Shared button hover effects and homepage scroll light trails remain available. See [the motion design notes](output/brand/MOTION-zhaox.md).

The `/brand` page documents the logo system, Inter and JetBrains Mono typography, brand colors, social avatar, and brand applications. SVG marks are available under `public/brand`; the app favicon uses the same X geometry. Fonts are bundled locally. See [the visual identity implementation notes](output/brand/BRAND-zhaox.md) for asset details and design decisions.

## Sprint 03 profile and case studies

Edit the shared profile and engineering approach in `src/content/profile.ts`. Projects features the ZhaoX case study. Add more public cases to `publishedProjectCaseStudies` in `src/content/projects.ts`.

For each approved case, add a unique lowercase slug with hyphens, a title, a short summary, topics, and at least one paragraph for each section: `problem`, `contribution`, `design-tradeoffs`, and `outcome`. Use the owner's actual contribution and outcomes they can verify and share. Rebuild to publish the case at `/projects/<slug>`. Keep published slugs and section anchors stable so readers and future search or Q&A features can reference them.

## Add or replace the public résumé

1. Confirm with the site owner which version and personal information can be made public. Place that PDF at `public/resume/zhaox-resume.pdf`. This path is directly accessible on a deployed site.
2. Rebuild the site. Contact shows **Download résumé** only when the file passes the build check. The button stays hidden if the PDF is absent. An invalid or unreadable file fails the build. Open the downloaded PDF as well to verify the full document.
3. Before public exposure, record the candidate build ID and the approved PDF's SHA-256. In a restricted preview of that build, check the downloaded file's digest, filename (`ZhaoX-Resume.pdf`), and ability to open on the supported mobile and desktop browsers. Verify keyboard activation and all public content and links. Confirm the recruiter sample, time target, and passing criteria with the site owner under BRD OD-04. Ask representative recruiters to restate the positioning and record their responses, elapsed time, and pass results.
4. After the owner approves release, publish the verified build with its matching PDF. Download and open the file from the public site, confirm its digest, and recheck public links, navigation, and cache behavior. A missing, unapproved, synthetic, unreadable, or mismatched PDF fails release acceptance.

To withdraw a résumé, rebuild and release without the PDF, then confirm the download link is gone and the old URL returns 404. Check the hosting platform's caches and access to historical public deployments. For a replacement or rollback, use a matching page and PDF from the same approved build.

Run the focused file checks with `node --experimental-strip-types --test tests/product.test.mjs tests/public-resume.test.mjs` on Node.js 22.18 or newer. The checks use synthetic files under `.next`. The [OpenSpec change](openspec/changes/zhaox-profile-launch/proposal.md) records the scope and acceptance evidence.

## Sprint 05 — Writing

`/writing` provides article search, an exact topic filter, result counts, and clear/empty/no-results states. Queries match titles, summaries, and topics literally, ignoring case and surrounding whitespace. Filter state stays in the current page session.

Maintain articles in `src/content/writing.ts`, using the `Article` contract in `src/lib/writing.ts`. Each article needs a unique lowercase hyphenated `slug`, a `draft` or `published` status, a title, summary, topics, a real `YYYY-MM-DD` publication date, and sections. Each section has a stable unique `id`, title, and typed blocks:

```ts
{ type: "paragraph", text: "A paragraph of approved public writing." }
{ type: "code", language: "typescript", code: "const idea = 'start small';" }
{ type: "list", items: ["A clear outcome", "A considered trade-off"] }
```

The motion controls article is available at `/writing/motion-controls`. The site-design example remains a draft. Confirm the article's content and intended publication date before marking it `published`, then rebuild. Only published summaries reach the list client; article bodies are read at `/writing/<slug>`. Draft and unknown paths return 404. Do not put drafts under `public` or import the whole catalogue into client components. Invalid or duplicate identifiers, invalid dates, or incomplete content fail validation. Keep published article slugs and section IDs stable; section IDs cannot use the shared layout identifiers `main-content` or `site-navigation`. To withdraw an article, change its status back to `draft` and rebuild; formal public cache/history handling remains part of the release process.

The renderer supports plain paragraphs, lists, and code with preserved whitespace; it does not execute HTML, Markdown extensions, or embedded scripts. Ask ZhaoX links to published articles through curated answers. It does not index draft content.

## Sprint 06 — Lab and motion

`/lab` links to eight local experiments. The six newer experiments use `src/components/lab/workbench.tsx` and cover caching, mock HTTP requests, database joins, design tokens, answer retrieval and product briefs. The original pair have independent controls.

- `/lab/signal-field`: a Canvas particle wave. Default settings are 24 columns × 16 rows, speed 0.6, and Mixed violet/cyan. Density ranges from 12 to 48 columns, speed from 0.25 to 1.5, and rendering DPR is capped at 2. It starts paused. Play/Pause preserve the current phase; Reset restores the defaults and pauses. Reduced motion prevents continuous playback, and hidden pages pause until the visitor explicitly resumes. Graphics-unavailable states retain explanatory text and navigation.
- `/lab/system-sketch`: a deterministic, manually stepped cache-hit/cache-miss request flow. Run request starts at Browser; Next step advances exactly once. Cache misses visit Database and fill Cache before returning. Mode changes are locked while running; Reset always returns to Cache hit and idle. The graph and ordered text trace describe a simulation, with no backend traffic or invented timing metrics.

Shared hover enhancements are limited to visitors without a reduced-motion preference. New navigation entries use the existing keyboard and focus behavior with an earlier mobile breakpoint.

Run the focused feature tests with the existing Node/TypeScript/React dependencies:

```sh
node --test tests/public-resume.test.mjs tests/writing*.test.mjs tests/lab*.test.mjs
npm run lint
npm run typecheck
npm run build
```

After starting that production build locally with `npm start`, verify real HTTP route status and draft isolation:

```sh
node tests/verify-writing-lab-http.mjs http://127.0.0.1:3000
```

Synthetic test data and transpiled renderer fixtures stay under tests / `.next`, never in the public catalogue. The [roadmap](output/ROADMAP.md) links BRD, PRD, SA, SD and the [OpenSpec change](openspec/changes/zhaox-writing-lab/proposal.md). Sprint 04's full SEO/accessibility/performance/release work and Sprint 07's AI/RAG remain deferred. Basic correctness and regression verification are part of these feature deliveries.

For an isolated long-content layout check after building, run `node tests/preview-writing-fixture.mjs` and open `http://127.0.0.1:3001`. It renders the actual article component with synthetic text and the site's CSS without publishing an article. Stop this fixture server after inspection. See [execution evidence](openspec/changes/zhaox-writing-lab/verification.md) for the measured viewport and interaction results.

# ZhaoX. — Futuristic AI visual identity

Updated 2026-11-09, following the owner's supplied brand board and explicit request to implement its theme. This visual direction supersedes the earlier simplified Sprint 02 SVG hero. Recruiter-first positioning, the profile-first launch, and the résumé availability contract remain in effect.

## Direction

A near-black canvas with violet and electric-blue light. The crossing ribbon X represents the intersection of product thinking and engineering. The hero uses a floating glass X and a field of luminous particles, with clear HTML copy on the left and a truthful qualitative capability strip below.

Headline: “Engineering the Future with Technology and AI.”

Positioning remains a full-stack software engineer with a product perspective. AI is a visual and future-facing brand theme; this release does not claim a live AI assistant, completed AI projects, or project counts. Navigation exposes the existing Home, Projects, About, and Contact routes. Brand is accessible from the footer.

## System

- Logo: white Zhao, gradient ribbon X, light-blue period. Shared `Wordmark` component for navigation, footer, and the brand page.
- Primary type: locally bundled Inter Variable. Technical labels and code: locally bundled JetBrains Mono Variable.
- Brand gradient: `#7C3AED → #3B82F6`. Primary: `#6366F1`. Technology: `#06B6D4`. AI accent: `#22D3EE`.
- Neutrals: `#0B0F19`, `#111827`, `#1F2937`, `#334155`, `#E5E7EB`.
- Headline gradients use lighter violet for legibility. Action gradients use darker stops under white button text.
- Focus indicators use cyan. Entrance motion is opt-in through `prefers-reduced-motion: no-preference`.

## Implemented surfaces and assets

| Surface | Location |
| --- | --- |
| Responsive homepage | `/` |
| Brand gallery and SVG downloads | `/brand` |
| Decorative hero | `public/brand/futuristic-ai-hero.webp` |
| Standalone transparent X | `public/brand/zhaox-mark.svg` |
| Rounded app icon | `public/brand/zhaox-icon.svg` |
| Face social avatar (displayed in a circle; JPG download) | `public/brand/zhaox-ai-avatar.jpg` |
| Browser favicon | `src/app/icon.svg` |

The brand gallery includes a wordmark, typography specimens, palette, social card composition, social avatar, and developer-theme application. It does not publish anything to social accounts.

The supplied reference guided a hero illustration generated with the built-in image-generation tool in this conversation. The generated 1536 × 1024 PNG was converted to WebP with the project's existing Sharp installation at quality 88; output size is 119,606 bytes. The original generated asset is retained outside the repository by the image tool. The live hero is decorative and locally served, with eager loading and high fetch priority, and does not require a third-party image service. Logo assets are authored SVG vectors.

Art direction / reusable prompt summary: dark navy Futuristic AI website hero, quiet negative space on the left for live text, floating angled smoked-glass tile with a luminous crossing-ribbon X on the right, purple orbital arc, electric-blue and violet particle waves flowing along the bottom, premium restrained lighting, no baked-in headline, navigation, metrics, or buttons.

## Content behavior

An approved résumé at `public/resume/zhaox-resume.pdf` enables the primary native Download résumé action on rebuild. With no résumé, About me is primary and the availability message remains visible. No public GitHub profile has been supplied, so the reference's GitHub button is not rendered. Project cases remain sourced from the existing approved-content catalog.

## Validation

- Production static build, TypeScript checks, and ESLint.
- Existing 10 résumé boundary tests.
- Browser inspection of desktop, tablet, and mobile Home and Brand layouts, image loading, page overflow, mobile menu, Escape focus return, and navigation.
- No deployment or Git write operations are part of this visual implementation.

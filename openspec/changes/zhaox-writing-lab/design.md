## Context

Implement CR-WL-01 from the [SD Index v1.0](../../../output/SD/SD-zhaox-writing-lab-index.md) and [Frontend SD v1.0](../../../output/SD/SD-zhaox-writing-lab-frontend.md). Existing site is Next App Router with static content and local brand assets. OpenSpec1.2.0/spec-driven is installed and initialized.

## Goals / Non-Goals

Goals: complete Writing and two interactive Lab demos with safe content boundaries and traceable local validation. Non-goals: independent backend, DB, RAG, publishing real unconfirmed content, Sprint04 campaign/deployment, new dependencies, Git, archive.

## Decisions

Inherit D01–D08 and CTR-WL v1.0 without material change. Writing worker owns content/model/routes/components/tests; Lab worker owns experiment content/model/routes/components/tests; coordinator owns shared navigation/styles, whole-site browser checks and evidence. File boundaries are listed in SD section1.

Implementation refinements: summary props explicitly exclude sections and all drafts; reading component can be verified with isolated synthetic fixtures without publishing a demo article. Native controls and CSS modules preserve existing brand tokens. SVG/CSS catalog graphics and local Canvas require no generated remote assets. Pure reducer traces and pure wave coordinates make negative/boundary tests deterministic. No request timing metrics are invented.

## Risks / Trade-offs

- Empty initial Writing → deliver honest state and test positive content using isolated fixtures.
- Draft data in client payload → server-only catalogue reachability and explicit summary projection, public response/artifact checks.
- Animation lifecycle leak → cancellation/cleanup and deterministic resource harness plus browser interaction.
- Navigation expansion → earlier collapsed breakpoint and target-width checks.
- Rendering unavailable → explanatory canvas fallback, no retry loop.

## Migration Plan

No data migration. Add static routes and navigation, rebuild locally, verify. Existing paths remain stable. Future public rollout/rollback requires the separate Sprint04 release process; source/content can be restored together and rebuilt. No deployment now.

## Open Questions

None blocking this local increment. Owner-approved published articles and formal hosting remain explicitly deferred.

## Verification approach

TA must map every OP01–14 to scenario and task. Use content/state unit tests, safe render fixtures, production build/static checks, local HTTP404/privacy boundaries and browser journeys/viewport checks. Preserve résumé test suite. Convergence reviews exact evidence rather than equating checked tasks with completion.

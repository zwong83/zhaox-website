# Writing / Lab — execution evidence

Date: 2026-11-09. Scope: local Sprint 05/06 delivery. Converged after independent review and two corrections; final 67 tests, static checks, production rebuild and HTTP all passed. No public release or archive performed.

## Environment and reproducible checks

Project `/Users/wongzhaoxuan/Documents/ChatGPT/zhaox/zhaox-website`; Node v25.8.0, Next 16.4.5, OpenSpec 1.2.0. No committed target revision exists for this untracked site; this record describes the working files below, not a fabricated commit. No package/config/environment change or new dependency.

| Command / operation | Actual result |
| --- | --- |
| `node --test tests/public-resume.test.mjs tests/writing*.test.mjs tests/lab*.test.mjs` | 67 passed, 0 failed, 0 skipped after review corrections: Writing 45, Lab 12, résumé 10 |
| `npm run lint` | exit 0; repeated after fixture preview helper addition |
| `npm run typecheck` | exit 0 after correcting two implicit callback parameter types in article validation |
| `npm run build` | exit 0; static pages generated, Writing has no published detail params, two Lab detail params |
| `npm start` | production preview ready at `http://127.0.0.1:3000`, bound to loopback; retained for owner preview |
| `node tests/verify-writing-lab-http.mjs http://127.0.0.1:3000` | pass: 12 routes, 13 client artifacts, draft absent |
| `node tests/preview-writing-fixture.mjs` | isolated real ArticleDocument/CSS at loopback :3001; inspected in browser, then stopped |

Initial typecheck failed on `topic` and `block` implicit-any callbacks. The owning implementer added the types, repeated 40 Writing tests and targeted lint, and the final whole-project typecheck/build passed. Node's MODULE_TYPELESS_PACKAGE_JSON warning does not fail these tests; package configuration was not changed to suppress it. No flaky or quarantined tests.

## Case results and traceability

The [TA](test-analysis.md) contains exact OP/scenario/decision/task mappings. All T01–20 are Passed within the test layers prescribed there; browser and synthetic-resource evidence are deliberately distinguished.

| Cases / source | Execution and implementation | Result |
| --- | --- | --- |
| T01–04 / OP02–04/06, W01/W02/W04, D01–04, tasks1.1/1.2 | `tests/writing.test.mjs` tests production `src/lib/writing.ts`: validated dates/IDs/content, drafts, sort, summary projection, exact literal query/topic AND, reducer clear, publication/withdrawal selectors. Server-only `src/content/writing.ts` uses these selectors for list and detail. | Passed |
| T05–06 / OP02–05/14, W01/W02/W03/N03, D02–04, tasks1.2/1.3 | `tests/writing-render.test.mjs` transpiles actual TSX via `writing-render-helper.mjs`; real React renderer verifies metadata/TOC/code/list, escaped hostile strings, empty/no-results and count. Actual controlled input/select/clear handlers drive the production reducer. | Passed |
| T07 / OP02/06, W04A, D02/03/08, task3.2 | HTTP `/writing`200 with no public articles; real draft `/writing/designing-zhaox`404 and unknown404. All 12 response bodies (including embedded RSC) and 13 `.next/static` client artifacts lack draft title `Designing ZhaoX. around product intent` and `DRAFT-ONLY-WL-SENTINEL`. | Passed |
| T08 / OP07, L01, D01, tasks2.1/3.2 | Browser followed Writing → Lab → Signal field, and visited System sketch; catalogue contains two named experiments, detail controls/local explanation/backlinks visible. Unknown Lab HTTP404. | Passed |
| T09 / OP08, L02, D05, task2.2 | `tests/lab.test.mjs`: production settings normalization, all numeric boundaries/nonfinite values, deterministic points and capped DPR. | Passed |
| T10–13 / OP08–10, L02–04, D05, tasks2.2/2.3 | `tests/lab-runtime.test.mjs` executes real `createSignalRuntime` with injected canvas, scheduler, media, visibility and observer. Static/resize updates, phase continuity/reset, null context, reduced motion, hidden/manual resume, single loop, stale callback/disposal/unsubscribe proven. These are resource-component tests, not OS/browser preference emulation. | Passed |
| T14–15 / OP11/12, L05/06, D06, task2.4 | `tests/lab.test.mjs`: real reducer exact hit/miss paths and trace prefixes, terminal and idle no-op, mode/run lock, completed rerun and resets without mutation. | Passed |
| T16 / OP08–12/14, L02/03/05/06/N03, D05/06, task3.2 | Real IAB production UI: keyboard End set Wave detail48 (768points); Home set Speed0.25; palette Cyan; Play showed Playing/Pause, Pause then Reset restored24/.60/Mixed/still. System hit reached5/5 Browser without Database; miss reached7/7 including Database and Cache refill. Running disabled Scenario/Run; completed disabled Next; rerun showed Step1 only; Reset returned Ready/hit. Graph current-node label and trace agreed. | Passed |
| T17 / OP01, N01, D07, tasks3.1/3.2 | At375, Enter opened Menu; Escape from Writing link closed it and focused Menu; Enter reopened then activated Writing, which navigated and closed menu. All detail routes report parent nav `aria-current=location`; index routes `page`. | Passed |
| T18 / OP14, N03, D07, tasks3.1/3.2 | Four routes × widths320/375/768/1440 all document scrollWidth=viewport width. Actual article renderer in isolated fixture with built global CSS + original module CSS: unbroken prose wraps; pre has overflow-x:auto and scrollWidth6231 while visible widths282/337/470/790. Directory anchor reaches #long-content; focused PRE ArrowRight scrolls40px. Fixture not published. Finite hover/entrance CSS only under no-preference; lifecycle reduce evidence T12. | Passed |
| T19 / OP13, N02, D07/08, task3.2 | Original10 résumé tests passed. Home/About/Projects/Contact/Brand200. Browser Home retains full-stack/product position and About me fallback with résumé-unavailable text. Projects remains empty. Native download JSX and file contract unchanged; no public/synthetic résumé added. | Passed |
| T20 / OP13/14, N02/03, D08, tasks3.2/3.3 | Lint/types/build passed. Targeted new production-source review finds no fetch, storage, cookies, analytics, eval, Function, raw HTML or business URL submission. New state is local; no external service/database/migration. README and roadmap include maintenance, deferred04/07 and content boundaries. | Passed |

## Browser evidence

IAB only, final production build; desktop/mobile dark layout inspected visually. No claim of multi-browser certification, FPS or load-test results. Evidence files are in [`output/verification/writing-lab`](../../../output/verification/writing-lab):

- `responsive.json`: 16 measured page/viewport combinations and current-nav semantics.
- `article-fixture-layout.json`: 4 measured isolated long-content/scroll cases.
- `writing-desktop.jpg`, `writing-mobile.jpg`: honest zero-article UI.
- `lab-desktop.jpg`: branded experiment catalogue.
- `signal-desktop.jpg`, `signal-mobile.jpg`: canvas and controls.
- `system-desktop.jpg`: completed cache-miss trace.
- `article-fixture-mobile.jpg`: synthetic layout evidence, not public content.

Browser flows used only DOM-backed observations and native semantic actions. The fixture preview uses real ArticleDocument output and mapped un-hashed CSS selectors; it is not evidence of a published article route. Source examples stay under tests/.next; fixture server was stopped. The production catalogue remains zero published articles.

## TDD provenance

Owning implementers reported observed intended Red → Green sequences during Apply; coordinator reran the original 61-test suite and the final corrected 67-test suite. Red runs are reported provenance rather than claimed coordinator re-execution:

- Writing: initial public selection retained drafts/wrong order; subsequent validation/filter/clear/detail group26failed →27passed; real renderer4failed →4passed; numeric/reserved IDs4failed →passed; joined-field literal query failed →passed. Final focused Writing suite40passed after type fixes and production selector wiring; callbacks/renderer are actual production paths.
- Lab: pure-module5 assertions initially failed (density11 instead of12, DPR3 instead of2, Run step-1 instead of0) →5passed. Actual runtime6 initially failed initial draw/RAF/capability/restriction behavior →6passed. Final combined Lab11passed. Resource tests do not duplicate a separate simulated production model.
- Shared CSS/navigation are post-implementation UI verification as prescribed by TA, not labelled TDD.

## Actual change inventory

- Writing: `src/lib/writing.ts`, `src/content/writing.ts`, `src/app/writing/{page.tsx,[slug]/page.tsx}`, `src/components/writing/{article-document.tsx,writing-index.tsx,writing-index-view.tsx,writing.module.css}`.
- Lab: `src/lib/{lab.ts,signal-runtime.ts}`, `src/content/lab.ts`, `src/app/lab/{page.tsx,[slug]/page.tsx,lab.module.css}`, `src/components/lab/{lab-artwork.tsx,signal-field.tsx,system-sketch.tsx}`.
- Shared: `src/components/layout/site-navigation.tsx`, `src/app/globals.css` (56rem mobile breakpoint and restrained hover/focus motion).
- Tests: `tests/writing{.test.mjs,-render.test.mjs,-fixtures.mjs,-render-helper.mjs}`, `tests/lab{.test.mjs,-runtime.test.mjs}`, `tests/verify-writing-lab-http.mjs`, `tests/preview-writing-fixture.mjs`; original résumé test unchanged.
- Documentation: base BRD v0.4 scope update; dedicated Writing/Lab BRD, PRD, SA, SD index/frontend; this OpenSpec change and TA; README; output/ROADMAP.md; browser evidence above.

## Boundaries and handoff

Sprint04 comprehensive SEO/accessibility/multi-browser/performance/release and Sprint07 AI/RAG remain deferred. No backend, database, vector index or model API introduced. The current experiments are browser-only conceptual demonstrations. Real public articles, résumé, projects/contact material and actual public release remain owner content/release work. No commit, push, spec sync, archive or deployment performed. These exclusions are the requested scope, not failed in-scope cases.

Independent reviewer returned **Converged** after inspecting artifacts, code, tests and evidence; see [convergence-review.md](convergence-review.md).

## Independent review corrections

Reviewer reproduced sparse `topics`, section `blocks`, and list `items` bypassing `.forEach` validation. The Writing owner added rejection regressions and fixed traversal; T02 now passes. The original invalid-content rejection contract is unchanged; no acceptance criterion is weakened.

Writing correction evidence: new sparse-catalogue/sections/topics/blocks/items cases first produced 38 pass / 3 fail (topics, blocks, items). Replacing those three `.forEach` traversals with `for...of` produced 45/45 focused Writing tests and targeted ESLint pass. Empty topics remain valid; the existing contract is not expanded.

Reviewer also identified DPR positive fractions below1 being clamped to1, while CTR-WL specifies `min(devicePixelRatio, 2)`. The Lab owner corrected the contract directly and added fractional-DPR regression. Red: 5pass/1fail (`1 !== 0.001`); Green: 12/12 Lab tests. Valid positive .001/.5/.75/1.25 remain unchanged; nonpositive/nonfinite fall back1; values above2 cap2. Physical canvas dimensions have an independent minimum1px guard.

After both corrections the coordinator ran the complete 67-test suite, global ESLint and typecheck: all exit0. Browser layout/interaction evidence above predates these two boundary-only corrections; no markup, CSS, routing or default valid state changed, so it remains applicable. Final build and HTTP proof are refreshed below before convergence.

Final corrected `npm run build` exit0; restarted loopback production preview and reran `node tests/verify-writing-lab-http.mjs http://127.0.0.1:3000`: pass12 routes/13 client artifacts/draftAbsent=true. The temporary stopped-server window during rebuild is not represented as passing HTTP evidence.

Independent final integration recheck: direct RSC requests (`RSC: 1`, same-origin `?_rsc`) for Writing and both Lab details returned200; draft and unknown Writing returned404. All five were `text/x-component`, with no draft title/body sentinel. OpenSpec status and strict validation passed.

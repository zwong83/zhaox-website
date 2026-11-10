# Writing / Lab 独立收敛审查

**结论为 Converged。** 审查日期为 2026-11-09，范围为 `zhaox-writing-lab` 的 Sprint 05 Writing、Sprint 06 Lab 和本地功能回归。OpenSpec 1.2.0 的 `spec-driven` 变更四项必需产物齐全，独立严格校验通过，问题数为 0。

需求方通过 CR-WL-01 授权按完整流程实施 Sprint 05、06。交互与技术细节属于任务内决定。核对依据为 [BRD v1.0](../../../output/BRD/zhaox/BRD-zhaox-writing-lab.md)、[PRD v1.0](../../../output/PRD/PRD-zhaox-writing-lab.md)、[SA v1.0](../../../output/SA/SA-zhaox-writing-lab.md)、[SD Index v1.0](../../../output/SD/SD-zhaox-writing-lab-index.md)、[Frontend SD 与 CTR-WL v1.0](../../../output/SD/SD-zhaox-writing-lab-frontend.md)。

## 语义覆盖

14 项 PRD 操作、三个能力规格的 21 个场景与 20 个 TA 用例均有可核对的实现与通过证据。验证层级沿用 [TA 用例矩阵](test-analysis.md#5-完整-test-case-matrix) 与 [执行证据](verification.md#case-results-and-traceability)。

| PRD 操作 / 规格 | 设计、用例与任务 | 实现和证据 |
| --- | --- | --- |
| OP-02–06 / WL-W01–04 | D01–04、D08；T01–07；1.1–1.3、3.2 | 服务端选择公开文章，索引只传摘要。验证内容校验、稳定排序、字面检索、精确主题交集、计数、清除、空态、无结果、安全正文与目录。增补和撤回通过重建所用选择函数验证。正向文章阅读使用实际组件和隔离样例，公开构建的草稿及未知路径返回 404。 [Writing 规格](specs/technical-writing/spec.md) · [内容校验](../../../src/lib/writing.ts) · [详情路由](../../../src/app/writing/%5Bslug%5D/page.tsx) · [渲染测试](../../../tests/writing-render.test.mjs) |
| OP-07 / WL-L01 | D01；T08；2.1、3.2 | Lab 展示两项真实可操作的本地实验。浏览器验证详情、说明和返回入口，HTTP 验证未知实验 404。 [Lab 索引](../../../src/app/lab/page.tsx) · [Lab 规格](specs/interactive-lab/spec.md) |
| OP-08–10 / WL-L02–04 | D05、D07；T09–13、T16、T18；2.2、2.3、3.1、3.2 | 实际资源控制器验证静态重绘、相位、归一化、无绘图上下文、减少动态、隐藏后手动恢复、单 RAF 和释放。浏览器证据覆盖可见控件、播放、暂停与重置。 [控件](../../../src/components/lab/signal-field.tsx) · [资源实现](../../../src/lib/signal-runtime.ts) · [资源测试](../../../tests/lab-runtime.test.mjs) |
| OP-11/12 / WL-L05/06 | D06、D08；T14–16、T20；2.4、3.2、3.3 | 实际 reducer 和浏览器证明两条轨迹、当前节点、完成边界、模式锁、重跑及重置。状态留在内存。 [状态模型](../../../src/lib/lab.ts) · [实验界面](../../../src/components/lab/system-sketch.tsx) |
| OP-01/13/14 / WL-N01–03 | D02、D07、D08；T06、T16–20；3.1–3.3 | 导航与既有简历、定位、项目、联系及品牌页回归通过。16 组生产页面宽度与 4 组隔离文章宽度均无页面级横向溢出。核对了键盘、焦点、当前栏目及局部代码滚动。新功能保持安全文本边界，未引入访客持久化或业务网络请求。 [导航规格](specs/writing-lab-navigation/spec.md) · [导航实现](../../../src/components/layout/site-navigation.tsx) · [视口记录](../../../output/verification/writing-lab/responsive.json) · [文章记录](../../../output/verification/writing-lab/article-fixture-layout.json) |

## 审查发现与关闭证据

- **P2，已关闭，T02 / WL-W04B。** 内容校验的 `forEach` 跳过稀疏槽位，允许主题、章节正文块和列表项目含缺项。独立审查用 `new Array(1)` 复现。实现者在加入回归用例后记录 3 项预期失败，改用 `for...of` 后 Writing 45 项全部通过。独立复跑 `node --test --test-reporter=dot tests/writing.test.mjs`，41 项单元测试通过。稀疏目录和章节也纳入回归，空主题数组仍可用。 [校验实现](../../../src/lib/writing.ts) · [T02 回归](../../../tests/writing.test.mjs#L94) · [修复证据](verification.md#independent-review-corrections)
- **P3，已关闭，T09 / WL-L02A。** 有效正小数 DPR 原先被抬到 1，与 CTR-WL 的 `min(devicePixelRatio, 2)` 不符。独立复现 0.5 和 0.75 都被处理为 1。实现者补充预期失败用例并修复。独立复跑 `node --test tests/lab.test.mjs`，6 项通过。有效正数保留且上限为 2，非正或非有限值回退到 1，物理画布宽高分别保留至少 1 像素。 [合同](../../../output/SD/SD-zhaox-writing-lab-frontend.md#signal-field) · [T09 回归](../../../tests/lab.test.mjs#L19) · [修复证据](verification.md#independent-review-corrections)

## 最终验证与交接

- 独立运行 `openspec status --change zhaox-writing-lab --json` 和 `openspec validate zhaox-writing-lab --type change --strict --no-interactive --json`，四项产物完成，严格校验通过且零问题。
- 独立对最终回环构建运行 `node tests/verify-writing-lab-http.mjs http://127.0.0.1:3000`，12 条路由和 13 个客户端产物通过。再以 `RSC: 1` 请求同源 `?_rsc`，Writing 索引和两个 Lab 详情返回 200，Writing 草稿和未知详情返回 404，五条均返回 `text/x-component` 且未见草稿标题或正文哨兵。`.next/prerender-manifest.json` 无公开文章详情参数。 [HTTP 检查](../../../tests/verify-writing-lab-http.mjs)
- 独立以内存测试夹具调用实际 `createSignalRuntime`，确认重新 Play 后过期 RAF 不能恢复旧循环，隐藏后只可手动恢复，减少动态仍可静态更新，销毁释放三类订阅。另以独立字面预期验证系统命中、未命中的每一步与末端 no-op。 [运行时实现](../../../src/lib/signal-runtime.ts) · [系统模型](../../../src/lib/lab.ts)
- 审查了实现者的 Red → Green 记录及协调者的最终全量结果。两项修复后合计 67 项测试通过，Writing 45、Lab 12、简历 10，整站 lint、类型检查与构建均退出 0。浏览器布局和交互沿用提交的 IAB 测量与截图。后续修复限定在非法内容和 DPR 边界，未改变页面结构或默认有效状态。 [完整验证记录](verification.md)

[任务](tasks.md) 1.1、2.2、3.2 的修复及重验已具备关闭证据。3.3 的独立结论以本文完成记录，由协调者关闭任务。真实公开文章、简历及其它资料待需求方确认。Sprint 04 专项、跨浏览器认证、线上性能与正式发布，以及 Sprint 07 AI/RAG 仍延期。此次收敛限于本地功能交付，规格同步、归档和发布需各自独立处理。

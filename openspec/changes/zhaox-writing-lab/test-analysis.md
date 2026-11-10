# Writing / Lab Test Analysis

**状态** TA-Ready。**日期** 2026-11-09。**变更** `zhaox-writing-lab`。本文是 `spec-driven` schema 的补充测试分析，不是新增 schema 内建产物。本文保留执行前的测试设计；执行后 T01–20 均已记录为 Passed，实际结果见 [verification.md](verification.md)。TA-Ready 本身不代表执行通过，也不独立授予 Apply 权限。

## 1. 基线与前置门禁

来源为 [BRD v1.0](../../../output/BRD/zhaox/BRD-zhaox-writing-lab.md)、[PRD v1.0](../../../output/PRD/PRD-zhaox-writing-lab.md) OP/AC-01–14、[SA v1.0](../../../output/SA/SA-zhaox-writing-lab.md)、[SD Index v1.0](../../../output/SD/SD-zhaox-writing-lab-index.md) 与 [Frontend SD v1.0](../../../output/SD/SD-zhaox-writing-lab-frontend.md) D01–08 / CTR-WL v1.0。已读取本变更 proposal/design/全部三个 capability specs/tasks，逐项核对下表。

协调者已报告本地 `/Users/wongzhaoxuan/.npm-global/bin/openspec` 1.2.0，当前 schema 为 spec-driven，四个必需产物完成，strict validation 0 issues。本分析没有把该报告伪称为自身再次执行的结果。用户明确要求端到端本地实现；具体行为为任务内工程决策，不宣称逐份文档另获签署。真实文章、生产发布及 Sprint 04/07 明确延后，不影响本轮的确定性验收。

现有基线为工作区中已完成的 Futuristic AI/简介站点、10 项 résumé 测试及现有 build/type/lint 命令。仓库未提供可用于本增量的已提交 target revision，验证应记录实际变更文件及运行时版本，不能编造 commit。所有新用例在 Apply 后执行。

## 2. 变更影响与风险

| 风险 | 来源与可能失败 | 主要检测 / 责任 |
| --- | --- | --- |
| R-W1 草稿泄漏 | OP-02/06；客户端导入整个目录，404 或静态产物含草稿 | T01、T04、T07；Writing / root |
| R-W2 内容/搜索错误 | OP-02–06；非法日期归一、重复锚点、非字面匹配、失效地址、文本执行 | T02–T06；Writing |
| R-L1 动画资源或偏好失控 | OP-08–10；越界点数、循环叠加、hidden/reduced/unmount 仍绘制、无 context 崩溃 | T09–T13；Lab |
| R-L2 模拟失配 | OP-11/12；trace/节点不同步，越界推进、模式变更破坏运行 | T14–T16；Lab / root |
| R-S1 新导航/样式回归 | OP-01/13/14；小屏溢出、键盘失效、原页面/简历契约改变 | T17–T20；root |
| R-S2 未授权数据副作用 | OP-12/14；输入执行、业务请求、storage、假指标或资料 | T06、T16、T20；Writing / Lab / root |

以上为基于变更的定性高优先级风险，没有概率或线上故障率资料。不存在新 API、数据库、鉴权角色、配置依赖、数据迁移或第三方业务请求；测试不能扩大到公司系统或公共服务。

## 3. 执行分工与方法

- **W** = Writing 实现者，负责任务 1.1–1.3；稳定逻辑、校验、过滤和可执行渲染 oracle 的 TDD **Required**，由同一实现者执行 `tdd-agent` 的 Red → Green → Refactor，保持测试及实现所有权一致。
- **L** = Lab 实现者，负责 2.1–2.4；数字/坐标、状态转换和实际资源拥有者的确定性生命周期测试 TDD **Required**。
- **R** = 协调者，负责 3.1–3.3，按 `ui-testing-agent` / `integration-testing-agent` / `regression-testing-agent` 对应分类执行共享与跨边界验证。纯 CSS 外观调整及截图检查不适用 test-first，因为 oracle 是浏览器可见布局；这不免除后置验证。
- **C** = 独立 convergence reviewer，消费每个用例的精确证据并核对语义覆盖，不代替失败的测试结果，不修改实现。

测试代码使用 Node 内建 test、已装 TypeScript/React/ReactDOMServer，无新依赖或配置。UI 仅用 `cua_repl` 操作本地浏览器。未能在浏览器模拟的 media/visibility/no-context 情况必须由可注入环境的生产资源模块测试证明；source regex 或复制一份模型不能代替实际生产路径。

## 4. 数据与环境

**F-W** 为隔离合成文章：`api-boundaries`（2026-11-09，title `API boundaries`，summary `Reliable services`，topics `Systems/API`）、`cache-notes`（同日，summary `API latency decisions`，topic `Systems`）、`design-notes`（2026-11-08，summary `Product flow [x]`，topic `Product`）；每篇有唯一章节和 paragraph/list/code。额外 draft 使用非敏感哨兵 `DRAFT-ONLY-WL-SENTINEL`。生产公开目录保持零条，测试 fixture 不放 public、不加入 production catalogue、不公开样例路由。

**F-L** 为生产逻辑的受控 RAF scheduler、visibility/media event target、ResizeObserver 和 canvas context double；记录 schedule/cancel/draw/subscribe/unsubscribe。时间与 phase 显式推进，不依赖真实等待或随机数。double 测试属于 unit/resource component，不能称为真实浏览器集成。

**ENV-U**：当前 Node 与项目已安装依赖，fixture 编译输出限 `.next` 内的独立测试目录。**ENV-H**：最终生产构建的 loopback 预览，只用正常同源 GET。**ENV-B**：本地 IAB/Chromium、英文/暗色、320/375/768/1440 CSS px；不宣称未测浏览器已支持。录制必要截图与状态，避免日志/凭据和项目外文件。既有测试文件清理按原授权/项目安全约束执行。

## 5. 完整 Test Case Matrix

全部用例 P0，设计时为 Planned，当前执行结果见 verification；“自动”表示实现后应自动执行的意图。每行只有一个主执行者与主测试层级。结果统一记入 [verification.md](verification.md)，包含用例 ID、精确命令/操作、结果与证据位置，不另造重复报告。

| Case | 来源 / 场景 / 风险 | 前置、输入、动作与精确 oracle | 主层级 / 专家 / 执行者 | 任务 / 自动化 |
| --- | --- | --- | --- | --- |
| T01 | OP-02/06；W01A/B；R-W1 | ENV-U/F-W。公开选择为 api、cache、design 的 date-desc/slug-asc 顺序；draft 被排除。摘要只有 slug/title/summary/topics/publishedAt，无 sections/draft 哨兵；输入不被修改。空目录返回零条且不伪造数据 | Unit / tdd-agent / W | 1.1；自动 |
| T02 | OP-06；W04B；R-W2 | ENV-U。有效 leap day 2024-02-29 可通过；2026-02-29、2026-02-30、非 YYYY-MM-DD 日期拒绝。重复/大写/空/非法 slug，重复/非法 section id，空 title/summary/topic/section/block、空 list/code/paragraph、非法 block/status 均拒绝。草稿也被校验；失败不返回可发布的半合格目录 | Unit / tdd-agent / W | 1.1；自动 |
| T03 | OP-03/04；W02A/B；R-W2 | ENV-U/F-W。` API `+Systems 得 api/cache；同 query+Product 得零；`[x]`+All 仅 design；空白+All 得三条；大小写不影响 query；topic `systems` 不等于 `Systems`。未知 topic/不匹配文字得零。Clear 的状态转换清空 query/topic 并恢复三条 | Unit / tdd-agent / W | 1.2；自动 |
| T04 | OP-06；W04C；R-W1/W2 | ENV-U/F-W。加入新合法 published 后能选中且未变文章 slug/section id 原样保留；将一条 published 改为 draft 后公开选择与详情选择不含它；unknown/draft 选择为空。只测试重建所用生产选择函数，不把此证据称为真实部署撤回 | Unit / tdd-agent / W | 1.1、1.3；自动 |
| T05 | OP-02–05；W01B/W02A/B/W03A；R-W2 | ENV-U，生产展示组件+F-W，TypeScript 隔离转译并 ReactDOMServer 渲染。公开页包含元数据、每章内容、唯一 heading id 与对应 TOC href、返回 `/writing`。列表/count、初始 empty 和已筛选 no-results 显示不同说明与恢复入口。可测试控制回调恢复 query/topic，或抽出受控视图以实测该绑定；不能只测另一份复制逻辑 | Component / tdd-agent / W | 1.2、1.3；自动 |
| T06 | OP-05/14；W03B/N03B；R-W2/S2 | ENV-U，paragraph/list/code 含 `<script>alert(1)</script>`、`<img onerror=...>` 及代码前导空格/换行。生产 renderer 输出转义文本，不产生 script/img 节点或 raw HTML；code 空白保留。禁止 eval/Function/dangerouslySetInnerHTML 的实现边界由评审补充 | Component security / tdd-agent / W | 1.3；自动 |
| T07 | OP-02/06；W04A；R-W1 | ENV-H，GET `/writing`、真实 draft slug 与未知 slug。列表200且诚实空态；draft/unknown 为404。public HTML/RSC与 `.next/static` 客户端产物无草稿标题/正文哨兵，初始无公开文章参数。不得因检查服务端私有源码存在草稿而错误判泄漏 | Integration / integration-testing-agent / R | 3.2；自动同源HTTP+定向产物检查 |
| T08 | OP-07；L01A；R-S1 | ENV-H/ENV-B，/lab列出两项、两详情实际可操作、用途/本地性质/返回入口可见；未知实验 GET404，不显示假运行结果 | UI journey / ui-testing-agent / R | 2.1、3.2；浏览器+同源HTTP |
| T09 | OP-08；L02A；R-L1 | ENV-U。density 输入11/12/24/48/49、小数、NaN/±Infinity；speed .24/.25/.6/1.5/1.51、NaN/±Infinity；palette非法。依CTR归一到合法值，非有限回默认；最多48×16=768点，DPR输入1/2/3实际≤2。相同参数/phase生成相同坐标，不修改输入 | Unit / tdd-agent / L | 2.2；自动 |
| T10 | OP-08/09；L02A/L03A；R-L1 | ENV-U/F-L生产资源控制器。初始默认24/.6/Mixed且无RAF；静态改参数/resize只绘一帧并显示新值。Play→推进时间→Pause保存phase→Play继续；Reset恢复phase0/默认/暂停且无待执行RAF。重复resize不累加变换倍率 | Resource component / tdd-agent / L | 2.2；自动 |
| T11 | OP-09；L03B；R-L1 | ENV-U/F-L canvas.getContext返回null。实际能力状态为不可绘制，明确fallback，Play不能创建循环；组件/页面仍提供返回Lab。不得抛未处理异常或不断重试 | Resource component / tdd-agent / L | 2.2；自动 |
| T12 | OP-10；L04A；R-L1 | ENV-U/F-L。初始reduced=true阻止Play，但控件更新静态帧；运行中触发reduce=true立即取消并暂停。运行中hidden取消RAF，visible保持暂停，手动Play才恢复（若无reduce）。状态说明与受限原因可渲染 | Resource component / tdd-agent / L | 2.3；自动 |
| T13 | OP-10；L04B；R-L1 | ENV-U/F-L。连续Play/快速Play-Pause-Play任一时刻最多一个待执行RAF；unmount/dispose取消全部RAF、释放media/visibility监听与observer；之后推进scheduler不再draw。重挂载不继承前实例订阅或phase。生产代码保留一致取消责任 | Resource component / tdd-agent / L | 2.3；自动 |
| T14 | OP-11；L05A；R-L2 | ENV-U。hit初始idle；Run→browser；逐次Next精确得到browser/api/cache/api/browser。miss路径精确browser/api/cache/database/cache/api/browser。每步trace等于路径前缀、active等于末项；completed后Next no-op、不超界；idle Next无效 | Unit / tdd-agent / L | 2.4；自动 |
| T15 | OP-12；L06A；R-L2 | ENV-U。running中SetMode与重复Run无效；idle/completed变模式清空trace；completed rerun只保留新browser首步；从idle/running/completed Reset均为hit/-1/空trace。输入状态不变异 | Unit / tdd-agent / L | 2.4；自动 |
| T16 | OP-08–12/14；L02A/L03A/L05A/L06A/N03B；R-L1/L2/S2 | ENV-B最终构建。用可见控件改密度/速度/色，Play/Pause/Reset的文案与画面一致；两种system模式Run/Next至完成，文字trace/图形active一致，运行锁模式、完成禁Next、Reset有效。无虚构时延/吞吐量，标明模拟。浏览器交互证据与T09–15资源证据分开记录 | UI interaction / ui-testing-agent / R | 3.2；浏览器 |
| T17 | OP-01；N01A；R-S1 | ENV-B桌面/375。Writing/Lab菜单可达；详情父栏目aria-current=location；键盘打开Menu，Escape关闭且focus=Menu；再打开并选路由后菜单关闭；索引返回有效。标签名称与可见状态一致 | UI keyboard / ui-testing-agent / R | 3.1、3.2；浏览器 |
| T18 | OP-14；N03A；R-S1 | ENV-B于320/375/768/1440检查Writing/Lab及两详情，document.scrollWidth≤innerWidth；label/keyboard/focus可用，步骤有文字等价。文章fixture渲染验证pre局部overflow与长词处理；浏览器无真实文章的限制明确记录。共享动效CSS只在no-preference启用，reduce条件静态 | UI layout / ui-testing-agent / R | 3.1、3.2；浏览器+受控样例渲染 |
| T19 | OP-13；N02A；R-S1 | 现有résumé10项测试+最终构建。Home/About/Projects/Contact/Brand200且核心定位/空项目状态保留；Home当前缺失résumé仍显示About fallback。有效文件的函数合同与原native download JSX保留并查验，若改动下载渲染则补隔离有效文件页面验证，不使用真实或新增公开PDF | Regression / regression-testing-agent / R | 3.2；现有测试+HTTP/浏览器 |
| T20 | OP-13/14；N02A/N03B；R-S1/S2 | 最终文件集与全部测试证据。lint/typecheck/build通过；新功能无fetch/业务外链提交、storage/cookie/analytics、代码执行、账号/上传；输入仅内存。实际变更与新依赖/配置无漂移；README记录文章状态/内容维护和04/07延期。不能把Next正常静态资源/RSC加载误报为业务外传 | Regression/security review / regression-testing-agent / R | 3.2、3.3；自动检查+定向实现评审 |

## 6. 操作、场景与任务完整性

| 来源 | 必需 cases | spec场景 | 主要任务 |
| --- | --- | --- | --- |
| OP-01 | T17、T18 | N01A、N03A | 3.1 |
| OP-02 | T01、T05、T07 | W01A/B | 1.1、1.2 |
| OP-03/04 | T03、T05 | W02A/B | 1.2 |
| OP-05 | T05、T06、T18 | W03A/B | 1.3 |
| OP-06 | T01、T02、T04、T07 | W04A/B/C | 1.1、1.3 |
| OP-07 | T08 | L01A | 2.1 |
| OP-08 | T09、T10、T16 | L02A | 2.2 |
| OP-09 | T10、T11、T16 | L03A/B | 2.2 |
| OP-10 | T12、T13、T18 | L04A/B、N03A | 2.3 |
| OP-11 | T14、T16 | L05A | 2.4 |
| OP-12 | T15、T16、T20 | L06A、N03B | 2.4 |
| OP-13 | T19、T20 | N02A | 3.2、3.3 |
| OP-14 | T06、T18、T20 | N03A/B | 3.1–3.3 |

这里 W/L/N 缩写分别指 specs 中 WL-W/WL-L/WL-N，全部场景均已映射。D01–04由T01–07覆盖，D05由T09–13/16覆盖，D06由T14–16覆盖，D07由T17–19覆盖，D08由T07/19/20覆盖。正向与适用负向、边界、恢复均有case；单元与浏览器重叠只用于不同责任（逻辑/资源 vs 实际可见操作）。

## 7. 执行、证据与收敛门槛

Apply 入口需要本TA、相应SD/合同、已完成的spec/task与用户本轮执行授权。W/L先按TDD保留至少失败/通过命令与摘要，再交付实际测试文件及case映射；R取得可测试产物后运行最终构建与loopback预览。所有证据写入统一verification，记录命令、版本、实际数量、case结果、截图与任何修复重测。不能以已勾任务或单次build代替对应case。

若当前浏览器无法操作减少动态、hidden、无context等环境，T11–13的生产资源harness是指定主证据，UI层只报告实际操作范围，不能虚称浏览器验证。若生产代码未提供可测试资源责任边界，应由L在已批准Apply中完成；不允许退化到source正则检查。Writing暂无公开文章，正向详情使用生产renderer+隔离fixture而非公开测试内容，真实HTTP仍覆盖404与草稿边界。

退出要求所有T01–20具有可信通过证据；任何失败、未执行、仅source regex的生命周期“测试”、fixture混入公开目录或不可解释重试均阻止本轮Converged，回到对应任务修复。没有既知flaky/quarantine，实际发现必须记账。C独立检查需求→scenario→task→test→代码和结果，并给出收敛结论。

## 8. 不适用、延期与剩余限制

独立API/provider-consumer契约、数据库事务/迁移、角色鉴权、分布式并发/重试/超时、消息、生产备份均不适用，因为增量无这些边界；进程内数据合同仍由T01–15验证。无真实远程依赖故障，适用的失败是非法内容、404和绘图不可用，均已覆盖。

Sprint04完整无障碍/多浏览器认证、负载/压力/容量专项、SEO与部署，Sprint07 AI/RAG均延期，不应要求本轮启动外部测试或相应专属报告。静态上限与生命周期验证不宣称实测FPS/负载成绩。公开文章、公开简历和正式托管仍是后期内容/发布事项，不构成本轮本地功能阻塞。

当前无未决行为或测试设计阻塞，验证资源与方法可在已授权项目内准备。**TA-Ready**，下一步由协调者进入Apply；结果是否Converged必须等待真实实现和证据。

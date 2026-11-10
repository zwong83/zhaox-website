# ZhaoX. Writing / Lab Frontend SD

**版本** v1.0。**来源** [SA v1.0](../SA/SA-zhaox-writing-lab.md)、[PRD v1.0](../PRD/PRD-zhaox-writing-lab.md)。本文件记录本轮授权范围内的工程决策与 CTR-WL v1.0 契约。

## 1. 模块、页面与依赖

| 归属 | 新增/调整目标 | 职责 |
| --- | --- | --- |
| Writing | `src/content/writing.ts` | server-side 文章目录，初始零公开文章，允许真实站点设计草稿 |
| Writing | `src/lib/writing.ts` | 无运行时外部依赖的类型、校验、公开选择、排序、筛选、摘要投影 |
| Writing | `src/app/writing/page.tsx`、`[slug]/page.tsx` | 静态索引、公开详情，动态 params Promise，unknown/draft notFound |
| Writing | `src/components/writing/*`、页面 CSS module | 摘要筛选 client island；正文/目录渲染；安全文本与代码 |
| Lab | `src/content/lab.ts` | 两个实验的稳定目录、摘要与用途 |
| Lab | `src/lib/lab.ts` | 固定路径、步骤状态转换、参数归一与粒子坐标纯函数 |
| Lab | `src/app/lab/page.tsx`、`[slug]/page.tsx` | 静态实验索引/详情、unknown 404 |
| Lab | `src/components/lab/*`、页面 CSS module | Signal Canvas 生命周期和控件、System sketch 控件与文字 trace |
| Shared | `site-navigation.tsx`、`globals.css` | 新入口、折叠菜单断点、减少动态下的克制交互效果 |
| Tests | `tests/writing.test.mjs`、`tests/lab.test.mjs` 等定向文件 | Node 原生测试、隔离 fixture 与安全渲染验证 |

依赖方向为 pages → domain/content/components；client components 只能导入纯函数与公开 props，禁止导入含 drafts 的目录。现有 `Container`、`Section`、`ButtonLink`、字体及色板复用。现有 résumé、Projects、About、Contact 保持契约。

## 2. ADR

| 决策 | 选择、理由与代价 | 对应 |
| --- | --- | --- |
| WL-D01 | 文章与实验均为仓库维护的静态内容。避免新增 CMS、数据库或账号；更新需重新构建 | OP-02、05–07 |
| WL-D02 | 文章用 discriminated typed blocks，不支持任意 HTML/MDX。减少注入与依赖，富媒体功能留后续 | OP-05、06、14 |
| WL-D03 | 服务端筛选 published，client 仅接收摘要投影。减小载荷并防止草稿/正文外泄 | OP-02–06 |
| WL-D04 | 搜索状态为组件 useState，字面匹配与精确主题 AND。URL/跨页保存非本轮需求 | OP-03、04 |
| WL-D05 | Canvas 原生 RAF + ref phase，默认暂停。最多 768 点与 DPR2，无动画依赖 | OP-08–10 |
| WL-D06 | System sketch 使用纯 reducer，轨迹由固定路径前缀导出；按钮不触发 fetch 或计时模拟 | OP-11、12 |
| WL-D07 | 保持 Server Components 为页面主体，只把筛选/实验分为 client islands；折叠菜单阈值提高到约56rem以容纳六项导航 | OP-01、13、14 |
| WL-D08 | 无新增遥测、网络、持久化；本地 build/static checks/test/浏览器作为可观测验证；生产专项留 Sprint04 | OP-13、14 |

## 3. CTR-WL v1.0：文章合同

合同就绪范围是 TypeScript 进程内数据与路由，无网络 API，不需要 OpenAPI。

- `Article`：`slug: string`、`status: 'draft' | 'published'`、`title: string`、`summary: string`、`topics: readonly string[]`、`publishedAt: string`（YYYY-MM-DD）、`sections: readonly ArticleSection[]`。
- `ArticleSection`：`id: string`、`title: string`、`blocks: readonly ArticleBlock[]`。
- `ArticleBlock`：`{ type:'paragraph', text:string }`、`{ type:'code', code:string, language:string }`、`{ type:'list', items:readonly string[] }`。文本以 React 插值输出，代码放 `pre/code`；不接受 HTML、执行脚本、链接/iframe 或任意组件类型。
- slug/section id 为小写字母数字分段 `^[a-z0-9]+(?:-[a-z0-9]+)*$`，文章 slug 全目录唯一，章节 id 同文唯一。标识必须为 string，禁止数字等通过正则隐式转换；章节 id 不得占用共享布局的 `main-content` / `site-navigation`，以保证目录目标不歧义。标题/摘要/topic/正文块内容非空，至少一个章节及每章至少一个 block。topics 去重，空白无意义字段拒绝。日期格式与真实公历日期均校验，不能依赖 Date 自动归一非法日期。
- 校验整个目录并拒绝不合格条目，以带条目标识的错误终止构建；draft 也按同一完整结构维护。初始目录可以为 `[]`，公开筛选只保留 published。
- 公开按 `publishedAt` 降序，同日 `slug` 升序；只投影 `slug/title/summary/topics/publishedAt` 给索引客户端。body/草稿不序列化。选择函数不可修改输入。
- `filterArticles(summaries, query, topic)`：trim+大小写归一 query，标题/摘要/topics 用空格拼接后做字面包含；topic 空字符串表示全部，其余做完整精确值；两个条件 AND。`Clear filters` 设置 query/topic 为空。
- `getPublishedArticle(slug)` 只对公开结果查找；页面详情和 metadata 使用相同选择逻辑。`generateStaticParams` 仅公开 slug，`dynamicParams=false`；无匹配则 `notFound()`。增加合格条目后构建生成新地址，撤回后重建不保留正文。
- TOC href 为 `#<section.id>`，heading id 使用完全相同字段。公开 slug/章节 id 的保持为维护者责任；不添加自动重命名。

## 4. CTR-WL v1.0：实验合同

实验目录固定 `signal-field` / `system-sketch`，名称/摘要/操作说明为文本。详情采用穷举绑定，不从 slug 动态执行模块。未知实验 404。

### Signal field

参数 density 整数 12–48 列（16 行），speed 0.25–1.5，palette Violet/Cyan/Mixed。默认 density24/speed0.6/Mixed。数字取有限值后 clamp，非有限回默认，density 取整；palette 非法回 Mixed。纯坐标函数不调用随机时间，时间/phase 作为参数以便可重复验证。

Canvas 宽高以容器尺寸生成，实际像素比 `min(devicePixelRatio, 2)`。canvas 重绘前重置 transform，不重复累加缩放。静态状态参数变化或 resize 时只绘制一帧。无 context 时说明绘图不可用，保留文字和返回入口，不创建循环。

状态优先级为 unavailable / reduced-motion / hidden > 用户 playing。phase 使用 ref 保留；Play 不创建第二条循环；Pause 取消 RAF 保留 phase；Reset phase0/default parameters/paused。delta time 限幅避免回到页面的大跳跃。`visibilitychange` 隐藏即取消并暂停，返回需手动 Play。`matchMedia('(prefers-reduced-motion: reduce)')` 更新时停止连续播放，静态参数仍可调整。卸载取消 RAF、移除 media/visibility 监听和 ResizeObserver。SSR 不读取 window，不产生 hydration 差异。

### System sketch

`mode: 'hit'|'miss'`，`step: number`，idle 为 -1；固定路径：

- hit `[browser, api, cache, api, browser]`
- miss `[browser, api, cache, database, cache, api, browser]`

`Run` 仅 idle/complete 时设置 step0；`Next` 仅 running 且未到末尾时 +1；complete 后 Next 为 no-op。`SetMode` 在 running 时 no-op，其他状态变更模式并 step-1；`Reset` 任意时刻回 hit/-1。trace 从 path.slice(0,step+1) 计算，避免图形/文本双份状态。当前节点含文字状态，trace 作为有序列表，当前步骤有易读 live status；不使用纯颜色表达含义。无 timers、fetch、storage 或真实缓存请求。

## 5. 体验与外观

Writing 延续深色/蓝紫，采用杂志式标题、搜索条、topic 控件、日期与摘要行；空状态不显示伪造文章卡片。阅读正文有窄行宽、目录、pre 局部 overflow、长词折行。Lab 为两张有真实入口的视觉卡片与实验舞台；页面写明本地概念演示。控件使用原生 label/input/select/button；按钮禁用与状态文字保持同步。

全局新增低幅 hover/focus 光晕或位移，运动仅在 `prefers-reduced-motion:no-preference` 下启用。导航入口 Home/Projects/Writing/Lab/About/Contact；details 用已有 aria-current=location 规则。折叠菜单沿用 Escape 焦点回归与 pathname 变化重置。320/375/768/1440 CSS px 无页面级横向溢出。

## 6. 数据、安全、运维和交付

无需 DDL/DML、数据库事务、缓存/messaging、权限服务、密钥、环境变量或配置依赖。没有新增外部业务 HTTP 或遥测，搜索和实验数据在卸载时丢弃。既有字体和图片本地提供。浏览器不需要执行代码示例。前端图形失败只影响图形，不影响文字、导航和另一个实验。

内容构建失败须修复目录后再构建；不降级发布坏内容。回滚未来使用配套内容和代码重建。托管、CDN、线上缓存撤回、告警、SLO、跨浏览器和压力测试留 Sprint04；不把局部验收作为正式上线验收。Sprint07 仅继承稳定文档地址及章节作为未来资料边界，不启动 RAG 后端。

## 7. 验证意图

| 来源 | 决策/合同 | 验证 |
| --- | --- | --- |
| OP-01、13 | D07、D08 | 新旧导航、active section、mobile Escape/route close、résumé 原测试回归 |
| OP-02–04 | D01、D03、D04 / ArticleSummary | 公开筛选、排序、大小写/空白/特殊字符、AND、无结果/清除 |
| OP-05、06 | D01–03 / Article | 有效/无效目录、日期边界、重复slug/章节、draft404、公开产物隔离、合成正文安全渲染 |
| OP-07 | D01 / LabCatalog | 两目录/详情可达及未知404 |
| OP-08–10 | D05 / Signal | clamp/点数、默认静态/播放/暂停/重置、无context、media/hidden/卸载、DPR |
| OP-11、12 | D06 / System | 两条完整路径、每步trace与图形、一致锁模式、重置和重跑、完成不超界 |
| OP-14 | D02、D07、D08 | 文本转义、键盘/viewport、无新增fetch/storage/analytics、静态构建 |

详细 TA 在 OpenSpec 补充文件中为每例分配执行者与证据，避免用单元测试冒充浏览器验收。实现不需要改变 package.json、安装包、Git 或部署。

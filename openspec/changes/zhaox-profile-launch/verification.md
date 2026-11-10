# ZhaoX. 简介版本地验证

**范围** `zhaox-profile-launch`，`spec-driven`。  
**环境** 2026-11-09，Node.js 25.8.0、Next.js 16.4.5、OpenSpec 1.2.0，Next.js 生产预览仅监听回环地址。  
**依据** [提案](proposal.md) · [设计](design.md) · [规格](specs/recruiter-profile/spec.md) · [测试分析](test-analysis.md)。

## 实施差异

- [固定资源检查](../../../src/lib/public-resume.ts) 在首页服务端渲染时检查目录和文件类型，拒绝符号链接、错误文件头及读取失败。仅缺失返回空。
- [首页](../../../src/app/page.tsx) 有文件时输出原生同源下载主链接。缺失时输出说明和 About 主链接。
- [文件检查测试](../../../tests/public-resume.test.mjs) 和 [发布交接](../../../README.md#add-or-replace-the-public-résumé) 支持回归及后续替换、撤回。

## 结果

| 用例 | 场景 / 任务 | 证据 | 结果 |
| --- | --- | --- | --- |
| TA-01、TA-02 | RP-02A、RP-03A、RP-03B、RP-04A / 1.1 | `node --test tests/public-resume.test.mjs`。10 项通过，覆盖三级缺失、正确文件头、空、截断、错误头、目录、有效及无效符号链接、目录符号链接、模拟 EACCES。Node 对独立直接加载 TS 模块发出模块类型提示，退出码为 0 | Passed |
| TA-03 | RP-03A / 2.1、2.2 | 以 `npm run build` 构建不含 PDF 的项目，在 4317 用 `npm start -- --port 4317` 启动。HTTP 检查得 Home 200、About 主样式、状态说明、无下载锚点及 PDF 404 | Passed |
| TA-04 | RP-02A、RP-03B / 2.1、2.2 | 在 `.next/resume-qa/valid` 的同源代码副本构建合成 PDF 版本，在 4318 启动。Home 的 `download` 为 `ZhaoX-Resume.pdf`，PDF 响应 200 且为 `application/pdf`，缓存头为 `public, max-age=0`。HTTP 取回文件与输入逐字节相同，且成功解析和渲染。Chrome 实际保存见补测记录 | Passed |
| TA-05 | RP-04A / 2.2 | 对 `.next/resume-qa/invalid` 副本执行 `npm run build`，退出码为 1，诊断包含 `Cannot validate public/resume/zhaox-resume.pdf` | Passed |
| TA-06 | RP-02A、RP-02B、RP-03A / 2.1、2.3 | 浏览器实测两个状态在 375、768、1440 CSS 像素均无横向溢出，主行动正确。Tab 到达下载锚点并有可见焦点，Enter 触发恰好一个同源 PDF GET。回环探针在此步骤返回 204 以避免写入浏览器下载目录，完整 PDF 传输与解析由 TA-04 验证。缺失版用键盘进入 About | Passed（本地激活与传输分别验证） |
| TA-07 | RP-01A、RP-05A、RP-05B / 2.3 | 浏览器核对 Home 与 About 定位、手机菜单键盘打开、Escape 和焦点恢复、Projects 真实空状态及 About 引导、当前导航标记和 Contact。回环请求探针确认首次普通访问无 PDF、统计或 API 请求。代码检查无新增网络探测或统计 | Passed |
| TA-08 | RP-04B、RP-04C / 3.1 | 评审 README 的公开内容确认、候选构建标识和文件摘要比对、招聘方复述的样本及结果记录、缺失或合成文件拒绝、公开后验证及撤回步骤 | Passed |
| TA-09 | RP-04B、RP-04C / 正式发布 | 等待需求方提供并确认真实简历、平台与正式支持的浏览器。实际浏览器保存、打开及上线后验证随发布验收 | Deferred to release |

`npm run lint`、`npm run typecheck` 和 `npm run build` 均退出 0。生产构建中 Home、About、Projects 和 Contact 均为静态。合成 PDF 构建仅在项目内的忽略目录，正式项目的公开文件路径仍等待真实资料。

合成文件 SHA-256 为 `9a1e708f11639deaa5d9f745d4ca40908450994e2b34ab959697347167df60c9`。

## Chrome 保存补测

需求方允许 Chrome 保存一份合成文件到默认下载目录。用当前 Sprint 02 首页构建独立测试副本，在回环端口 4321 服务新合成 PDF。简历检查、URL 和下载文件名契约沿用本变更。

在 Chrome 首页用 Enter 激活主下载链接。浏览器发出下载完成事件，报告保存名为 `ZhaoX-Resume.pdf`。用 `cmp` 将保存文件与测试输入逐字节比较，通过。该测试样本 SHA-256 为 `6d76fdfd2835460e42b9b3b6f39d8df1e54dc0a2323887d84766769c31bd45c9`。对浏览器保存文件执行 `pdfinfo` 和 `pdftoppm`，成功解析一页 PDF 1.4 并渲染为 612 × 792 PNG。

## 就绪

独立收敛复核确认 Chrome 原生保存和发布交接两项问题已关闭。本地增量结论为 Converged，5 项任务全部完成，OpenSpec 1.2.0 严格校验无问题。TA-09 随正式发布验收，依赖真实公开简历、正式平台和发布授权。此结论只覆盖简历增量。

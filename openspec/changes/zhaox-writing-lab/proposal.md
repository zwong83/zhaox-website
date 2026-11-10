## Why

ZhaoX. 已具备个人简介和 Futuristic AI 品牌页面，但缺少文章阅读与实际可操作的实验空间。用户要求 Sprint04、07 延后，按完整文档链实现剩余 Sprint05、06。

## What Changes

- 增加 Writing 公开文章索引、文字搜索、主题筛选、正文/目录和草稿隔离，初始零公开文章。
- 增加 Lab 索引和 Signal field / System sketch 两个真实浏览器实验，具备可预测的控件、静态/减少动态模式及重置。
- 导航加入 Writing/Lab，适配较窄屏幕；保留品牌与原简历/简介/项目契约。
- 加入内容/状态测试与本地浏览器证据，更新维护文档。

## Capabilities

### New Capabilities

- `technical-writing`: 内容发现、筛选、安全阅读、稳定地址与草稿边界。
- `interactive-lab`: 本地实验、粒子生命周期和确定性系统模拟。
- `writing-lab-navigation`: 新栏目导航、响应式与原功能回归。

### Modified Capabilities

无。既有 recruiter-profile 的可观察契约保持；当前无已同步的 main specs 需要修改。

## Impact

影响 src/app/writing、src/app/lab、src/content、src/lib、相关组件、共享导航/样式及定向测试。沿用 Next/React 和已安装依赖，不添加 API、数据库、配置、外部服务、访客持久化或遥测。初始文章为空，真实材料以后由需求方确认。

## Source baseline and authorization

[BRD v1.0](../../../output/BRD/zhaox/BRD-zhaox-writing-lab.md)、[PRD v1.0](../../../output/PRD/PRD-zhaox-writing-lab.md) OP01–14、[SA v1.0](../../../output/SA/SA-zhaox-writing-lab.md)、[SD Index v1.0](../../../output/SD/SD-zhaox-writing-lab-index.md)、[Frontend SD v1.0](../../../output/SD/SD-zhaox-writing-lab-frontend.md) D01–08/CTR-WL v1.0。CR-WL-01 为本轮用户任务；具体选择在已授权执行范围内，不声称用户逐项签署。

## Out of scope

Sprint04 专项SEO/完整审计/性能与部署、Sprint07 AI/RAG、真实文章的公开发布、CMS、评论、账户、后台、数据库、Git写操作、main specs同步和archive。必要功能测试属于本轮交付。

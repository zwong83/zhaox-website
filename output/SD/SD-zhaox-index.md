# ZhaoX. 个人简介版 System Design Index

**版本** v0.1　**日期** 2026-11-09　**状态** 需求方已批准用于本地首发增量，并授权初始化 OpenSpec 和 Apply。  
**范围** 首页简历主行动、同版本公开文件、缺失预览与发布检查。**负责人** 网站需求方。

## 1. 来源与设计权威

| 资料 | 版本与状态 | 适用范围 |
| --- | --- | --- |
| [BRD](../BRD/zhaox/BRD-zhaox.md) | v0.2，OD-01 至 OD-03 已确认 | 招聘方、简介版、下载简历、案例延后 |
| [PRD](../PRD/PRD-zhaox.md) | v0.1，需求方确认本增量适用 | PR-01 至 PR-07 与 AC-01 至 AC-07 |
| [SA](../SA/SA-zhaox.md) | v0.1，本增量已批准 | GAP-01、GAP-02、F-01 至 F-04 |
| [Frontend SD](SD-zhaox-frontend.md) | v0.1，本增量已批准 | 首页、静态资源边界与交付设计。文件契约 CTR-01 |
| SRS、FRS | 本增量无需单独文档 | 需求方批准以 PRD 的明确验收作为本增量的详细需求基线 |
| 变更记录 | [zhaox-profile-launch](../../openspec/changes/zhaox-profile-launch/proposal.md) | 首发前调整本地 Sprint 01 原型的主入口，范围以提案为准 |

## 2. 特性覆盖与责任

| 特性 | 现状或问题 | 目标技术视图 | 设计与验证 |
| --- | --- | --- | --- |
| F-01 简历下载 | SA-D01、GAP-01 | [SD-D01](diagrams/SD-D01-runtime.puml) 成功下载分支 | ADR-01、CTR-01、V-01、V-04 |
| F-02 缺失引导 | SA-D01、GAP-02 | [SD-D03](diagrams/SD-D03-fallback.puml) 缺失与 About 引导 | ADR-02、V-02 |
| F-03 内容与发布 | GAP-02 | [SD-D02](diagrams/SD-D02-release.puml) 文件检查和发布、撤回分支 | CTR-01、ADR-03、V-03、V-05、V-06 |
| F-04 现有体验 | SA-D01 与代码基线 | [SD-D04](diagrams/SD-D04-navigation.puml) 复用定位与导航 | V-04、V-05、V-07 |
| 案例和文章 | BR-03、BR-06 | 随后续需求补充 | Deferred |

| 视角 | 适用性及权威位置 |
| --- | --- |
| 架构、前端 | 适用。Frontend SD 第 1 至 3 节 |
| 接口和数据 | 仅同源静态文件契约适用，收敛在 Frontend SD 的 CTR-01。无新增服务接口和业务数据写入 |
| 质量和交付 | 适用。Frontend SD 第 4 至 5 节 |
| Backend SD、Integration SD、持久化及中间件 | 不适用。已有 Next.js 站点可承载页面与静态文件，增量无独立服务、数据库、DDL、DML、队列、外部系统或单独的共享 API |

## 3. 评审、就绪与下一步

已完成独立评审并修订 CTR-01、SD-D02 至 SD-D04 和 V-06 至 V-08。需求方在本轮同意设计、详细需求基线及本地 Apply。PlantUML 源随文档维护，当前环境未执行渲染。

| 门禁 | 结论 |
| --- | --- |
| 语义覆盖 | 覆盖本地首发增量和既有体验回归。案例、文章延后 |
| Contract-Ready | CTR-01 v0.1，本地增量 |
| Frontend-Ready / SD-Ready | Ready，本地增量。正式平台支持及发布验收见下表 |
| 正式公开发布 | 简历文件、公开范围和发布环境验收待完成。实际素材不是本地准备和测试的前置条件 |

| 事项 | 负责人 | 时点 |
| --- | --- | --- |
| 选定正式支持的浏览器与托管环境，确认 OD-04 的发布验收条件、OD-05 的发布条件与 OD-06 的公开资料 | 需求方 | 公开发布前。若改变下载或缓存契约则先回到 SD |

正式变更位于项目 OpenSpec 上下文。选定平台后验证文件打包、缓存、移动端下载与撤回流程。

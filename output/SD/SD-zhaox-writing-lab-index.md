# ZhaoX. Writing / Lab SD Index

**版本** v1.0。**状态** SD-Ready，用于用户本轮明确要求的本地实现链路。并非独立用户逐项审批或公开发布授权。

| 权威来源 | 版本 / 责任 | 结论 |
| --- | --- | --- |
| [增量 BRD](../BRD/zhaox/BRD-zhaox-writing-lab.md) | v1.0 / 业务与范围 | Sprint05/06；04/07延期 |
| [PRD](../PRD/PRD-zhaox-writing-lab.md) | v1.0 / OP01–14、AC01–14 | 完整可测试需求；沿用当前项目的 PRD 详细需求基线方式 |
| [SA](../SA/SA-zhaox-writing-lab.md) | v1.0 / 流程、状态、数据边界 | SA-Ready |
| [Frontend SD](SD-zhaox-writing-lab-frontend.md) | v1.0 / D01–08、CTR-WL v1.0 | Contract-Ready，静态数据与进程内合同 |
| Backend / Integration SD、DDL、OpenAPI | 不适用 | 无新业务后端、数据库或外部接口 |

## 来源及授权

用户明确要求以 BRD、PRD、SA、SD、SDD 实现剩余 Sprint，前文允许执行者决定具体方案。上述有界工程选择在此授权内，未引入新依赖、远程服务、公开发布、费用或 Git 操作。不再为同一实现重复索取许可。原材料/发布待办只约束正式公开，不阻塞本地空内容功能验收。

## 覆盖和责任

Writing 实现者拥有内容合同、文章路由、过滤/安全渲染及对应单元/组件测试；Lab 实现者拥有两个实验及纯函数/状态测试；协调者拥有共享导航、克制动效、跨页浏览器验证、既有回归和证据。独立收敛审查比较 PRD→场景→任务→代码/证据，不修改代码。

所有 OP-01–14 已在 Frontend SD 第7节和 SA 第3节映射。当前无阻塞本地实现的未决设计事项。正式文章、公开简历、部署环境、Sprint04全面审计及Sprint07的RAG设计均明确延期。配置、Git写操作、公开发布和规格归档不包含在任务内。

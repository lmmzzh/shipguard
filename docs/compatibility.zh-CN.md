# 每项职责只选一个默认来源

[English](compatibility.md) · [技能包索引](skill-index.zh-CN.md)

技能包表示可用清单。一次任务只选当前阶段需要的技能。已有 [Workflow Kit](https://github.com/lmmzzh/codex-workflow-kit) 可复用三个默认技能，[iOS Skills](https://github.com/lmmzzh/ios-ai-collaboration-skills) 负责平台专项，[PatchTrail](https://github.com/lmmzzh/patchtrail) 提供文件证据。

| 任务 | ShipGuard | 现有替代 |
| --- | --- | --- |
| 上下文与边界 | scope-declaration | current-task-capsule 与 project-task-capsule 只留一份摘要，摘要不代表授权 |
| 风险 | risk-preflight | high-risk-preflight 或 ios-high-risk-preflight |
| 诊断 | diagnose-loop | ios-diagnose-loop |
| 实施 | code-change-guardrails | ios-code-change-guardrails |
| 设计交付 | figma-ui-delivery | figma-page-family-planner 或 ios-ui-page-family-planner |
| 本地化 | i18n-baseline-rollout | Kit 的同名选装项，或 ios-i18n-baseline-rollout |
| 验证 | verification-loop | ios-verification-loop |
| 交接 | handoff | handoff-retrospective 或 development-handoff-retrospective |

安装前枚举项目级和个人级的名称、目录、来源、版本和摘要。保留用户修改，逐项比较。已装 Kit 的同名本地化技能时跳过此项，或明确选择一个来源。分目录仍可能同时发现两项。不要自动重命名、覆盖或移除原文件。

已有 Kit 三项时，建议只增加 startup-router、scope-declaration、code-change-guardrails、scope-audit、verification-loop、judgement-log。复用 Kit 的预检和交接。原生平台任务优先选同阶段的 iOS 专项。新会话中复核发现结果，区分可见、建议和实际使用。

Core 缺少诊断、架构、设计、本地化和本地方案专项。按[路由中的替代步骤](../skills/core/startup-router/SKILL.md)处理，或从索引单独选择需要的目录。

## 复查发现结果

在 Codex CLI 0.177.4 的隔离环境中，Kit 可发现 5 项，ShipGuard 可发现 13 项，iOS 可发现 10 项。分目录合装得到 28 条记录、27 个名称，两份 `i18n-baseline-rollout` 同时启用。

原生项目可保留 Kit 默认三项与上面的六项 ShipGuard 技能，再加 `ios-diagnose-loop`、`ios-ui-page-family-planner`、`ios-i18n-baseline-rollout`。实测为 12 条启用记录、12 个不同名称。根据实际需要还可进一步精简。[评测说明](../evaluations/README.zh-CN.md)区分了发现与推荐。

# 技能包索引

[English](skill-index.md) · [快速开始](quick-start.zh-CN.md) · [兼容表](compatibility.zh-CN.md)

首次接入选 Core，排查未知故障选 Diagnosis，设计交付选 UI，多语言改动选 i18n。Full 是全部目录清单。组合使用时各目录只装一份。

<!-- pack:start -->
| 技能包 | 数量 | 成员 |
| --- | --- | --- |
| [core](../packs/core.json) | 8 | [startup-router](../skills/core/startup-router/SKILL.md), [scope-declaration](../skills/core/scope-declaration/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [scope-audit](../skills/core/scope-audit/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [judgement-log](../skills/core/judgement-log/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [diagnosis](../packs/diagnosis.json) | 6 | [startup-router](../skills/core/startup-router/SKILL.md), [diagnose-loop](../skills/delivery/diagnose-loop/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [ui](../packs/ui.json) | 6 | [startup-router](../skills/core/startup-router/SKILL.md), [figma-ui-delivery](../skills/specialized/figma-ui-delivery/SKILL.md), [architecture-zoom-out](../skills/delivery/architecture-zoom-out/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [i18n](../packs/i18n.json) | 5 | [startup-router](../skills/core/startup-router/SKILL.md), [i18n-baseline-rollout](../skills/specialized/i18n-baseline-rollout/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [handoff](../skills/core/handoff/SKILL.md) |
| [full](../packs/full.json) | 13 | [startup-router](../skills/core/startup-router/SKILL.md), [scope-declaration](../skills/core/scope-declaration/SKILL.md), [local-plan-writer](../skills/core/local-plan-writer/SKILL.md), [judgement-log](../skills/core/judgement-log/SKILL.md), [handoff](../skills/core/handoff/SKILL.md), [risk-preflight](../skills/delivery/risk-preflight/SKILL.md), [diagnose-loop](../skills/delivery/diagnose-loop/SKILL.md), [architecture-zoom-out](../skills/delivery/architecture-zoom-out/SKILL.md), [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md), [scope-audit](../skills/core/scope-audit/SKILL.md), [verification-loop](../skills/delivery/verification-loop/SKILL.md), [i18n-baseline-rollout](../skills/specialized/i18n-baseline-rollout/SKILL.md), [figma-ui-delivery](../skills/specialized/figma-ui-delivery/SKILL.md) |
<!-- pack:end -->

## 使用边界

明确的低风险单文件任务直接进入最小修改。请求分析时保持只读，出现高风险行为先预检。声明记录已有差异与允许项，审计对照起点区分归属，验证只记录实际证据。需要交接时再整理交接材料。

项目使用的编译入口、验收设备、保护范围和文档路径留在自己项目内。需要具体能力时点开表中的对应技能。

## 按源目录查看职责

源目录与安装包用途不同。Core 包从 core 与 delivery 两处取文件。写本地方案属于选装项。安装时以上方自动生成的成员表为准。

| 目录 | 技能 | 使用条件与输出 |
| --- | --- | --- |
| core | startup-router | 意图不明确时判断下一步 |
| core | scope-declaration | 获准的复杂改动需要记录范围、禁止项、起点与验收条件 |
| core | scope-audit | 按声明和起点复查变化归属、重叠、越界与缺口 |
| core | judgement-log | 有明确人工判断时追加依据，更正保留原始记录 |
| core | local-plan-writer | 用户要求保存方案时输出本地文档 |
| core | handoff | 跨人或跨会话交接时区分证据和未决项 |
| delivery | risk-preflight | 敏感流程先确认行为边界和回退路径 |
| delivery | diagnose-loop | 原因未明时列出证据、假设与判别步骤 |
| delivery | architecture-zoom-out | 状态归属或模块边界不清时评估结构调整 |
| delivery | code-change-guardrails | 限定已授权的修改范围，简单编辑就近检查 |
| delivery | verification-loop | 已实施行为需要专项验证时选择相应证据 |
| specialized | figma-ui-delivery | 整理设计稿、页面族和状态，实施要有单独依据 |
| specialized | i18n-baseline-rollout | 稳定基准语言、占位符和目标语言的上线顺序 |

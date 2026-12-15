# 第一次使用

[English](quick-start.md) · [Codex 接入](use-with-codex.zh-CN.md) · [其他组合](skill-index.zh-CN.md)

先使用临时项目。从同一版本的 [Core 清单](../packs/core.json) 选择完整的技能目录。

<!-- pack:start -->
1. [startup-router](../skills/core/startup-router/SKILL.md) · `skills/core/startup-router`
2. [scope-declaration](../skills/core/scope-declaration/SKILL.md) · `skills/core/scope-declaration`
3. [risk-preflight](../skills/delivery/risk-preflight/SKILL.md) · `skills/delivery/risk-preflight`
4. [code-change-guardrails](../skills/delivery/code-change-guardrails/SKILL.md) · `skills/delivery/code-change-guardrails`
5. [scope-audit](../skills/core/scope-audit/SKILL.md) · `skills/core/scope-audit`
6. [verification-loop](../skills/delivery/verification-loop/SKILL.md) · `skills/delivery/verification-loop`
7. [judgement-log](../skills/core/judgement-log/SKILL.md) · `skills/core/judgement-log`
8. [handoff](../skills/core/handoff/SKILL.md) · `skills/core/handoff`
<!-- pack:end -->

## 安装和验证

把对应目录整体放进代理的项目技能目录，保留原目录名和 SKILL.md。已有同名或等价技能时先参考[兼容表](compatibility.zh-CN.md)。在新的 Codex 会话检查可用技能。

> 只分析替换订阅页面的影响，保持支付、恢复购买和资格判断不变，暂不修改代码。

预期得到只读边界、受保护行为和验证计划，产品文件没有变化。对照[四种结果](../examples/sub-01.zh-CN.md)。另行授权实施后，沿用明确范围，记录原有改动，审查本轮增量，单独列出缺失证据。

## 升级和移除

旧版 5 项 Core 可逐个增加 scope-declaration、scope-audit 和 judgement-log。把旧路由和技能与新版在临时目录对照。备份用户修改，合并需要的差异，再重新发现技能。回退时使用原备份。卸载时只删除自己安装且未改动的目录。

# 在 Codex 中使用

[English](use-with-codex.md) · [首次使用](quick-start.zh-CN.md)

在可信项目中使用 `.agents/skills/<技能名>/SKILL.md`。先检查项目与个人目录中已有的技能，只复制缺失的目录。保留技能名，不将分类目录当成技能名。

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

## 第一次提问

`使用 $startup-router 判断这个需求。只评估替换展示层的影响，不改文件。`

显式调用只验证可用性。要测试自动选择，在新会话里省略技能名重试。将推荐、调用证据和实际结果分开。

- 只读分析到证据与不确定项为止。要求保存文档时才落盘。
- 已获授权的低风险修改可直接进入实施，保留已有改动并检查受影响路径。
- 敏感改动先识别行为控制方，再验证正常路径和回退路径。
- 缺少专项技能时使用[路由中的简版流程](../skills/core/startup-router/SKILL.md)，或只补装对应目录。

扩展前查看[兼容表](compatibility.zh-CN.md)。技能无法拦截文件写入，运行结果仍需实际验证。

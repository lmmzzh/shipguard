# ShipGuard

[English](README.md) · [v0.2.1](https://github.com/lmmzzh/shipguard/releases/tag/v0.2.1) · [首次使用](docs/quick-start.zh-CN.md) · [技能包](docs/skill-index.zh-CN.md) · [更新记录](CHANGELOG.md)

**先定范围，再查改动。** 给移动端与前端开发代理明确的修改边界，再核对本次实际变化。

[![订阅页标题已更新，购买和恢复购买还需要在设备上验证。](assets/shipguard-zh.gif)](examples/sub-01.zh-CN.md)

> 替换订阅页展示，保持支付、恢复购买和资格判断不变。只分析，暂不实施。

| 阶段 | 应得到的结果 |
| --- | --- |
| 修改前 | 识别入口与回退，保持交易语义。 |
| 检查差异 | 把已有的笔记修改和本轮页面修改分开，列出任何资格判断变化。 |
| 交接时 | 分开列出已观察结果、未知项和下一步，不能从差异推断真机测试通过。 |

[演练四种结果](examples/sub-01.zh-CN.md) · [异步数据诊断](examples/anonymized-mobile-bug-diagnosis.md) · [设计交付示例](examples/anonymized-ui-delivery-plan.md)

## 从 Core 开始

可从[发布页](https://github.com/lmmzzh/shipguard/releases/tag/v0.2.1)下载 `shipguard-core-v0.2.1.zip`，也可使用当前源码。压缩包中的 `skills/` 已将成员平铺，另附来源清单和许可。下表路径对应完整源码。

将所选目录复制到测试项目的 `.agents/skills/`，每项保留完整技能目录，遇到已存在的同名项先跳过。新开会话输入上面的需求。第一步应只读分析，简单提交标题可直接回答。

<!-- pack:start -->
1. [startup-router](skills/core/startup-router/SKILL.md) · `skills/core/startup-router`
2. [scope-declaration](skills/core/scope-declaration/SKILL.md) · `skills/core/scope-declaration`
3. [risk-preflight](skills/delivery/risk-preflight/SKILL.md) · `skills/delivery/risk-preflight`
4. [code-change-guardrails](skills/delivery/code-change-guardrails/SKILL.md) · `skills/delivery/code-change-guardrails`
5. [scope-audit](skills/core/scope-audit/SKILL.md) · `skills/core/scope-audit`
6. [verification-loop](skills/delivery/verification-loop/SKILL.md) · `skills/delivery/verification-loop`
7. [judgement-log](skills/core/judgement-log/SKILL.md) · `skills/core/judgement-log`
8. [handoff](skills/core/handoff/SKILL.md) · `skills/core/handoff`
<!-- pack:end -->

每次只选必要步骤。缺少专项时参照[路由替代步骤](skills/core/startup-router/SKILL.md)。技能提供协作指令，文件权限依赖宿主控制，验证结论依赖实际证据。使用目录分发，无需通过包管理器安装。

## 接入与维护

- [Codex 使用](docs/use-with-codex.zh-CN.md) · [升级与移除](docs/quick-start.zh-CN.md) · [项目配置](docs/how-to-adapt-to-your-project.md)
- [兼容表](docs/compatibility.zh-CN.md) · [隐私](docs/privacy-and-sanitization.md) · [路由评估](evaluations/README.zh-CN.md)
- [范围声明](templates/scope-declaration.md) · [审计](templates/scope-audit.md) · [判断记录](templates/judgement-log.md)

初次接入项目可选 [Workflow Kit](https://github.com/lmmzzh/codex-workflow-kit)，平台专项见 [iOS Skills](https://github.com/lmmzzh/ios-ai-collaboration-skills)，文件证据见 [PatchTrail](https://github.com/lmmzzh/patchtrail)。三者都可以独立使用。

维护时先修改[技能包清单](packs)，再运行 `node scripts/check-packs.mjs --write` 同步说明。执行 `node scripts/check-packs.mjs` 和 `python3 scripts/check_docs.py`，按[发布检查表](docs/release-checklist.md)核对。[贡献说明](CONTRIBUTING.md) · [MIT](LICENSE)。

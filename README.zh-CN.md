# ShipGuard

[English](README.md)

ShipGuard 是一套移动端优先的 AI Agent 协作 skills，面向真实 App 交付场景。

它关注真实交付里最容易出问题的地方：范围不清、风险流程被顺手改坏、问题没诊断清楚就开始改、Figma 还原缺少设备检查、多语言占位符和长文案出错、改完没有验证就说完成，以及下一轮工程师或 Agent 接不上上下文。

这些 skills 来自近期真实移动端项目交付实践，经过脱敏和泛化后整理成公开版本。部分 skills 也适用于 Web 前端项目，尤其是 UI、多语言、验证和交接这类工作流。但第一版的主场仍然是移动端。

ShipGuard 不是安全扫描器，不是 SAST 工具，不是 CLI，也不是 npm / PyPI 包。

你不需要运行：

```bash
npm install shipguard
npx shipguard
pip install shipguard
```

它的用法是：把需要的 skills 复制到你的 Agent 本地 skills 目录里，再按自己的项目规则、构建命令、测试命令、风险流程和文档路径做最小改写。

## 为什么需要它

AI coding agents 很快，但真实移动端项目里，快不等于能安全交付。很多 Web 前端项目也会遇到相似的交付风险。

常见问题通常不是模型完全不会写代码，而是：

- 还没对齐范围就开始改。
- 一个小 bug 顺手改到了高风险流程。
- UI 调整被扩成隐藏重构。
- Figma 页面没有做截图或设备检查。
- 多语言改动漏了占位符、换行或长文本表现。
- 修复还没验证，就被描述成已经完成。
- 下一轮工程师或 Agent 不知道从哪里接。

ShipGuard 把这些问题拆成一组可以复制使用的 skills，让 Agent 在改代码前、改代码中、改完以后，都有更清楚的工作边界。

## 快速开始

第一次使用，不要先研究全部 skills，直接从 Core Pack 开始。

复制下面 8 个 skills 到你的 Agent 本地 skills 目录：

- [startup-router](skills/core/startup-router/SKILL.md)
- [scope-declaration](skills/core/scope-declaration/SKILL.md)
- [risk-preflight](skills/delivery/risk-preflight/SKILL.md)
- [code-change-guardrails](skills/delivery/code-change-guardrails/SKILL.md)
- [scope-audit](skills/core/scope-audit/SKILL.md)
- [verification-loop](skills/delivery/verification-loop/SKILL.md)
- [judgement-log](skills/core/judgement-log/SKILL.md)
- [handoff](skills/core/handoff/SKILL.md)

然后对 Agent 说：

```text
请先使用 ShipGuard startup-router 判断这次任务类型和风险，再决定是否开始改代码。
```

如果你想看更详细的中文上手说明：

- [快速开始](docs/quick-start.zh-CN.md)
- [Codex 使用说明](docs/use-with-codex.zh-CN.md)

英文完整索引：

- [Skill Index](docs/skill-index.md)

## Core Pack 包含什么

Core Pack 是默认推荐的最小组合。

它包含：

1. `startup-router`：先判断这次任务属于诊断、风险预检、代码修改、验证还是交接。
2. `scope-declaration`：动任何文件之前，先把本轮能改什么、不能碰什么、怎么算通过写成显式记录。
3. `risk-preflight`：任务可能碰到高风险流程时，先说清楚允许改什么、不能碰什么。
4. `code-change-guardrails`：真正改代码前，锁住改动范围，避免顺手扩改。
5. `scope-audit`：改完后把实际改动和声明逐条对账，越界要一条条列出来，不做汇总。
6. `verification-loop`：改完后区分已经验证的证据和还没验证的风险。
7. `judgement-log`：人做了仓库记不住的判断时（审批意见、放弃的方案、真机确认）立刻记下来。
8. `handoff`：需要下一轮接手时，整理改了什么、验证了什么、还剩什么。

这条流程可以理解成：

```text
先判断任务
-> 声明本轮范围
-> 再看风险
-> 改代码前守边界
-> 改完对账越界
-> 验证
-> 记下人的判断
-> 需要时交接
```

## 其他 skills

如果任务更复杂，可以再补其他 skills。

问题原因不清时：

- [diagnose-loop](skills/delivery/diagnose-loop/SKILL.md)

涉及架构、模块边界或大范围重构时：

- [architecture-zoom-out](skills/delivery/architecture-zoom-out/SKILL.md)
- [local-plan-writer](skills/core/local-plan-writer/SKILL.md)

Figma / UI 交付时：

- [figma-ui-delivery](skills/specialized/figma-ui-delivery/SKILL.md)

多语言 / 文案 key / 占位符 / 长文本时：

- [i18n-baseline-rollout](skills/specialized/i18n-baseline-rollout/SKILL.md)

Pack manifest：

- [core](packs/core.json)
- [diagnosis](packs/diagnosis.json)
- [ui](packs/ui.json)
- [i18n](packs/i18n.json)
- [full](packs/full.json)

## 仓库结构

```text
skills/       公开版 Agent skills
packs/        skill pack manifest
templates/    可复用输出模板
docs/         理念、上手、适配、隐私和发布检查
examples/     已脱敏示例
```

## 隐私规则

不要把真实项目名、内部文档路径、私人路径、日志、截图、埋点 key、客户数据、产品策略或真实业务流程写进公开 skills。

公开仓库里只放方法，不放项目事实。

如果你要把 ShipGuard 改成自己项目可用的版本，请把项目细节留在自己的私人 workspace 里。

## Roadmap

后续可以继续补更深的平台专项：

- iOS
- Flutter
- Android
- Web frontend

第一版先保持克制：提供移动端优先的 Agent 协作护栏，同时保留部分可复用到 Web 前端的工作流。

## License

MIT. See [LICENSE](LICENSE).

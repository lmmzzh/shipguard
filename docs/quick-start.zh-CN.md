# 快速开始

ShipGuard 不是一个需要安装运行的命令行工具，也不是 npm / PyPI 包。

它是一套可以复制到 Agent 本地 skills 目录里的协作规则。

第一次使用时，不需要先研究全部 skills。先复制一小组默认 skills，让 Agent 具备最基本的任务分流、风险预检、代码修改护栏、验证和交接能力。

## 1. 先从 Core Pack 开始

如果你不知道应该先用哪些 skills，就先用 Core Pack。

复制这 5 个目录：

```text
skills/core/startup-router
skills/delivery/risk-preflight
skills/delivery/code-change-guardrails
skills/delivery/verification-loop
skills/core/handoff
```

这组 skills 给 Agent 一条轻量交付流程：

```text
先判断任务
-> 再看风险
-> 改代码前守边界
-> 改完验证
-> 需要时交接
```

## 2. 复制 skills

把选中的 skill 文件夹复制到你的 Agent 本地 skills 目录里。

每个文件夹都要保留自己的 `SKILL.md`：

```text
startup-router/
  SKILL.md
risk-preflight/
  SKILL.md
code-change-guardrails/
  SKILL.md
verification-loop/
  SKILL.md
handoff/
  SKILL.md
```

不同 Agent 工具的本地 skills 目录可能不一样。  
如果你的 Agent 工具有自己的目录规则，按它的规则放，但保留 `SKILL.md` 内容。

如果你使用 Codex，可以先看：

[Codex 使用说明](use-with-codex.zh-CN.md)

## 3. 用第一句提示词试一下

复制 Core Pack 后，可以在真实任务里先这样问：

```text
请先使用 ShipGuard startup-router 判断这次任务类型和风险，再决定是否开始改代码。
```

如果任务可能碰到高风险流程，继续问：

```text
请使用 ShipGuard risk-preflight，在改代码前先列出允许改什么、不能碰什么、需要验证什么。
```

真正改代码前，可以说：

```text
请使用 ShipGuard code-change-guardrails，控制这次改动范围，不要顺手扩改。
```

改完以后，不要直接接受“已完成”，可以说：

```text
请使用 ShipGuard verification-loop，区分已经验证的证据、还没验证的风险和下一步检查项。
```

如果下一轮工程师或 Agent 可能继续接手，可以说：

```text
请使用 ShipGuard handoff，总结这次改了什么、验证了什么、还有什么风险、下一轮从哪里继续。
```

## 4. 按你的项目做最小改写

ShipGuard 是公开通用版。真正用于项目时，需要按你的项目改写。

至少要改：

- 构建命令
- 测试命令
- 模拟器、浏览器、真机或设备检查方式
- 高风险用户流程
- 不能随便改的目录
- 本地文档路径
- handoff 保存位置
- 团队对“已验证”的要求

不要把私人项目事实提交到这个公开仓库。

比如：

- 真实项目名
- 内部路径
- 日志
- 截图
- Figma 文件名
- 埋点 key
- 客户数据
- 产品策略
- 真实业务流程

这些应该只留在你的私人 workspace 里。

## 5. 需要时再加其他 skills

先用 Core Pack。只有任务需要时，再加其他 skills。

问题原因不清时：

```text
skills/delivery/diagnose-loop
```

涉及架构、大文件拆分、模块边界时：

```text
skills/delivery/architecture-zoom-out
skills/core/local-plan-writer
```

Figma / UI 交付时：

```text
skills/specialized/figma-ui-delivery
```

多语言 / 本地化 / 文案 key 改动时：

```text
skills/specialized/i18n-baseline-rollout
```

完整英文索引见：

[Skill Index](skill-index.md)

## 6. ShipGuard 不能替代什么

ShipGuard 不能证明代码一定正确。

它不能替代：

- 编译
- 测试
- 模拟器、浏览器或真机检查
- 产品验收
- 安全审查
- 人的判断

它只是帮助 Agent 在真实移动端项目里，把范围、风险、验证和交接说得更清楚。遇到相似交付风险的 Web 前端项目，也可以复用其中一部分工作流。

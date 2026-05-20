# 在 Codex 中使用 ShipGuard

这份文档说明如何手动把 ShipGuard skills 用在 Codex 里。

ShipGuard 不是包管理器安装项。

不要运行：

```bash
npm install shipguard
npx shipguard
pip install shipguard
```

## 1. 先复制 Core Pack

大多数移动端 App 任务，以及交付风险相似的 Web 前端任务，可以先复制 Core Pack：

```text
skills/core/startup-router
skills/delivery/risk-preflight
skills/delivery/code-change-guardrails
skills/delivery/verification-loop
skills/core/handoff
```

把这些目录复制到你的 Codex 本地 skills 目录里。

每个目录都要保留：

```text
SKILL.md
```

## 2. 第一次怎么触发

开始一个任务时，可以先说：

```text
请先使用 ShipGuard startup-router 判断这次任务类型和风险，再决定是否开始改代码。
```

如果任务可能涉及高风险流程，继续说：

```text
请使用 ShipGuard risk-preflight，在改代码前先明确允许改什么、不能碰什么、需要验证什么。
```

真正开始实现前：

```text
请使用 ShipGuard code-change-guardrails，控制这次改动范围，不要顺手扩改。
```

准备接受结果前：

```text
请使用 ShipGuard verification-loop，告诉我哪些已经验证、哪些还没验证、证据是什么。
```

需要交接时：

```text
请使用 ShipGuard handoff，整理改动范围、验证证据、未解决风险和下一轮入口。
```

## 3. 按项目改写

ShipGuard 公共版不能知道你的项目真实情况。

用于真实项目之前，请把复制到本地的 skills 改成你的项目版本。

至少改这些内容：

- 构建命令
- 测试命令
- 质量检查命令
- 模拟器、浏览器、真机或设备检查方式
- 高风险用户流程
- 不能随便改的文件和目录
- 本地文档路径
- handoff 输出位置

示例：

```text
Run tests -> 改成你项目真实的测试命令
Run build -> 改成你项目真实的构建命令
High-risk flow -> 改成登录、支付、订阅、Onboarding、路由等真实风险流程
Docs path -> 改成你项目本地方案或交接文档目录
```

## 4. 推荐 Codex 工作流

普通代码任务：

```text
startup-router
-> risk-preflight if needed
-> code-change-guardrails
-> verification-loop
-> handoff if needed
```

原因不清的 bug：

```text
startup-router
-> diagnose-loop
-> risk-preflight if the likely fix touches risky flows
-> code-change-guardrails
-> verification-loop
-> handoff
```

UI / Figma 任务：

```text
startup-router
-> figma-ui-delivery
-> code-change-guardrails
-> verification-loop
-> handoff
```

多语言任务：

```text
startup-router
-> i18n-baseline-rollout
-> code-change-guardrails
-> verification-loop
-> handoff
```

## 5. 不要做什么

不要把私人项目细节复制进这个公开仓库。

不要公开：

- 内部项目名
- 私人路径
- 日志
- 截图
- Figma 文件名
- 埋点 key
- 客户数据
- 产品策略
- 真实业务流程

也不要把 `verification-loop` 当成业务功能已经正确的证明。

它只能帮助你区分：

```text
哪些已经验证
哪些还没验证
还有什么风险
```

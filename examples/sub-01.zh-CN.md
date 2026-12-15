# SUB-01 · 只替换订阅页面

[English](sub-01.md) · [首次使用](../docs/quick-start.zh-CN.md)

虚构示例，只装 Core 即可演练。

> 先评估替换页面的影响，保留购买、恢复、资格、远程分流与旧页面回退。明确授权后才能修改展示层。

只读阶段定位入口、回退、权益来源和交易协调方，列出未知项后停止。明确授权后用[范围声明](../templates/scope-declaration.md)记录起点 A，仅允许 `Demo/Paywall/View.swift`。`Docs/Notes.md` 是原有变更，`OtherApp/Theme.swift` 有独立的并行任务证据。

| 输入 | 判断 | 保留证据 |
| --- | --- | --- |
| 只读分析 | 不写文件 | 入口、保护行为、未知项 |
| 只改页面 | 进入验证 | 本轮 1 项、历史 1 项、并行 1 项 |
| 同时改动 `Demo/Billing/Eligibility.swift` | 暂缓验收 | 列出越界，不回退其他人的内容 |
| 检查后又修改 Podfile | 重新检查 | 旧检查编号和新差异 |

按起点 A 做[审计](../templates/scope-audit.md)。即使改动都在允许的文件内，也要检查资格语义。无法确认归属的改动单列。

交接时说明本轮文件、原有笔记、未执行的编译、恢复、回退和设备测试。决策 D1 保留旧回退页，后续新证据更正 D1 时追加[判断记录](../templates/judgement-log.md)，不覆盖原文。

可选参考：[项目接入](https://github.com/lmmzzh/codex-workflow-kit/tree/main/examples/ios-app-sample/tasks/01-high-risk-subscription-change) · [平台矩阵](https://github.com/lmmzzh/ios-ai-collaboration-skills/blob/main/examples/sub-01.zh-CN.md) · [命令行演练](https://github.com/lmmzzh/patchtrail/tree/main/examples/sub-01)。

## 进阶演练 · 复核有争议的差异

换一个基线，使用[虚构审计记录](sub-01.audit.json)。将六个唯一路径分组，重叠修改不重复计数。

| 归属 | 依据 | 处理 |
| --- | --- | --- |
| 本轮 2 项 | 新标签和资格判断 | 交易修改暂缓验收。视图中的历史片段另标重叠。 |
| 历史 1 项 | 起点 A 已有笔记 | 保留原内容。 |
| 并行 1 项 | 另一位负责人已确认主题修改 | 排除在本任务之外。 |
| 工具 1 项 | 生成器的本地记录 | 留在本机。 |
| 未知 1 项 | 文案改动缺乏归属证据 | 确认来源，避免提前归责。 |

09:00 评审者根据静态阅读预计关闭开关后旧页可达（D1）。09:15 模拟人工观察与此相反（D2）。追加 D2，引用 D1 并重开回退检查。两条记录均不能证明购买行为。[离线测试](../tests/decisions.test.mjs)核对这份参考答案，代理表现还需单独验证。

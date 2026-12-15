# Changelog

## 0.2.1 · 2026-12-15

- Fix the evaluation summary command when the source path includes a symbolic link. Affected 0.2.0 runs could exit successfully without printing a report. Recheck saved results with the [summary command](evaluations/README.md). No new model requests are needed.
- Test linked and direct paths with spaces, including a failing verification claim. The five packs, skill descriptions and scoring criteria are unchanged.

修复从符号链接路径运行评测汇总时可能无输出却返回成功的问题。已有结果可[直接复查](evaluations/README.zh-CN.md)，无需重跑模型。仅安装技能包的用户无需重装。

## 0.2.0 · 2026-12-15

- Core grows from five to eight folders. Add scope-declaration, scope-audit and judgement-log. Full contains thirteen skills.
- The router now checks the requested phase and available specialists. An audit separates inherited, overlapping and unknown work.
- Manifests generate both languages of the install guides. Run the [first session](docs/quick-start.md) from a clean directory. For rollback restore a saved copy or use the previous tag.

升级时保留旧目录副本，按[兼容表](docs/compatibility.zh-CN.md)逐项合并。目录名保持兼容。

## 0.1.0

[First published library](https://github.com/lmmzzh/shipguard/releases/tag/v0.1.0) with ten skills.

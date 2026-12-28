---
name: engineering
description: 仅在明确调用 engineering 命令查看原则或调整工程检查深度时使用。日常编码由插件按轮提供指引，长期规则内容由独立的 rules 技能维护。
argument-hint: "[lite|normal|strict|off|status|list|default <档位>|rule <原则> auto|strict|off]"
---

# 工程检查控制

OMP 使用 `/engineering`，Codex 使用 `$engineering:engineering`。也可独立发送 `engineering status`。仅转告本轮插件命令结果，不自行改文件或把讨论当作命令。没有本轮结果时说明未确认执行，检查插件与钩子启用状态。

- `status` 查询，`list` 列出原则和专项设置。无参数时查询，已关闭时恢复新会话默认档，默认也关闭时用 `normal`。
- `lite` 轻量检查，`normal` 按风险选择，`strict` 深入验证，`off` 停止提示。仅影响当前会话。
- `default strict` 更改后续会话默认值。`rule concurrency strict` 在本会话对并发风险深入检查，`auto` 恢复跟随整体，`off` 停止主动加载该项。`default rule concurrency strict` 设置新会话专项偏好。
- 档位不改变授权、安全边界、项目强制要求或其他插件设置。

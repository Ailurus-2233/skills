---
name: reply
description: 只在用户显式调用 reply 插件查询或更改回复档位时使用。不要因讨论档位或出现同名代码而执行命令。
argument-hint: "[brief|normal|detail|off|status|default <档位>]"
---

# 回复详细程度

命令由插件在模型调用前处理。按本轮 Reply 钩子返回的结果简短答复，不另行改写配置，不切换 Ponytail。没有本轮命令结果时，不声称已切档。请用户检查插件和钩子是否已启用，并单独发送 `reply status`。

- `brief`、`normal`、`detail`、`off` 调整当前会话。
- `status` 只查询当前档位和新会话默认值。无参数时，已开启则查询，关闭时恢复默认值，默认也关闭时恢复 `normal`。
- `default <档位>` 保存新会话默认值，保留当前会话选择。

Codex 可使用 `$reply:reply detail`，OMP 使用 `/reply detail`。整条消息只写一条命令。

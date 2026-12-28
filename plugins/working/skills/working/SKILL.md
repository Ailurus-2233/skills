---
name: working
description: 仅在用户显式调用 working 命令查询或切换开发技能共享工作档位时使用。讨论档位、普通开发请求和同名代码不触发。
argument-hint: "[auto|lite|normal|deep|status|default <档位>]"
---

# 共享工作档位

单独发送一条命令，如 OMP 的 `/working deep`、Codex 的 `$working:working deep` 或 `working deep`。只转告本轮插件命令结果，不自行改写配置。缺少本轮结果时说明未确认执行，检查插件和钩子是否启用。

- 无参数或 `status` 查询当前会话和新会话默认值。
- `auto` 沿用各技能默认判断，`lite` 聚焦直接路径，`normal` 覆盖相关边界，`deep` 深入分析间接影响。仅设置当前会话。
- `default <档位>` 只保存后续新会话默认值。首次默认 `auto`。

档位仅应用于 Clarify、Design、Debug 和 Verify，单次明确要求优先。对 Debug 调整调查深度，对 Verify 调整额外场景和证据检查深度。所有指定验收条件均须覆盖。档位不控制修复规模，不触发其他技能、扩大授权、减少必要验证或更改其他插件档位。

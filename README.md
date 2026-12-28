# Skills

## 开发规则

安装完整的 [rules](skills/rules/SKILL.md) 目录即可独立管理规则。查询和检查只读，安装时不创建规则文件。

| 示例 | 行为 |
| --- | --- |
| 初始化项目开发规则 | 根据实际项目补缺，保留已有约定 |
| 创建默认 Git 规则 | 用[模板](skills/rules/templates/git-rules.md)创建缺失的项目规则 |
| 分析当前项目的编码习惯 | 列出依据与分歧，要求生成时才写入 |
| 记住，我的所有项目默认使用中文注释 | 更新个人编码规范 |
| 整理 AGENTS.md，把 Git 约定迁入专项文件 | 保留必要约束并更新相对引用 |

个人规则放在 `~/.agents/rule/`，项目规则放在工作树的 `.agents/rule/`。按需使用 `git-rules.md`、`engineering-rules.md` 和 `coding-standards.md`。项目私有文件加 `.local.md` 后缀，例如 `git-rules.local.md`。在 Git 仓库中写入私有内容前先核实未被跟踪并设置本地排除。目录约定本身不会让宿主自动加载文件。

## Git 操作

[git](skills/git/SKILL.md) 支持更新代码、合并分支、生成提交信息、提交、推送、创建分支和工作树。可以单独调用或组合使用，例如“只生成暂存区的提交信息”“把 `feature/reconnect` 合并到 `main` 并推送”“更新当前分支后，为 `feature/reconnect` 创建工作树”。

`git` 独立读取规则。可调整的约定逐项按本次要求、项目私有专项、项目公共专项、根目录通用指引、项目惯例、个人规则、技能默认值的顺序采用。单次操作不修改长期规则。

## 开发环境

在 CC Switch 中分别安装下列技能的完整目录，再由能访问目标用户配置的 Agent 执行。安装技能本身不会更改开发环境。

| 技能                                             | 示例                   | 行为                                                                                                                                                                   |
| ------------------------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [install-devenv](skills/install-devenv/SKILL.md) | 安装开发环境 | 默认给 Codex 和 OMP 安装 [Ponytail](skills/install-devenv/references/ponytail.md) 及配套技能、[reply 插件](skills/install-devenv/references/reply.md)、[git](skills/git/SKILL.md) 和 [rules](skills/rules/SKILL.md)。保留已有设置。 |
| [update-devenv](skills/update-devenv/SKILL.md)   | 更新已安装的技能和插件 | 默认检查 Codex 和 OMP 的用户级安装，按原来源升级。未安装的组件不会被补装。                                                                                             |

可以限定范围，例如“只给 OMP 安装 reply”“只更新 Codex 的 Ponytail”。插件内的技能随插件升级。其他工具见[各宿主入口](skills/install-devenv/references/agent-targets.md)。

## 实现和回复档位

Ponytail 控制实现范围，首次默认 `full`。reply 控制回复篇幅，首次默认 `normal`。两者可独立关闭。安装完成后开启新会话，Codex 需能运行 Node.js 并在 `/hooks` 审核信任钩子。不要单独安装插件内部的 `SKILL.md` 来代替插件。

| 操作               | Codex                             | OMP                      |
| ------------------ | --------------------------------- | ------------------------ |
| 本会话严格控制实现 | `$ponytail:ponytail ultra`        | `/ponytail ultra`        |
| 新会话默认标准实现 | `$ponytail:ponytail default full` | `/ponytail default full` |
| 查询回复档位       | `$reply:reply status`             | `/reply status`          |
| 本会话简短回复     | `$reply:reply brief`              | `/reply brief`           |
| 本会话标准回复     | `$reply:reply normal`             | `/reply normal`          |
| 本会话详细回复     | `$reply:reply detail`             | `/reply detail`          |
| 新会话默认简短回复 | `$reply:reply default brief`      | `/reply default brief`   |
| 关闭回复篇幅偏好   | `$reply:reply off`                | `/reply off`             |

单独发送 `reply detail` 等文本指令也可切换。单独发送 `reply` 时，已开启则查询，关闭时恢复默认档位，默认也关闭时恢复 `normal`。普通请求中明确指定的篇幅只影响该次回复。

如需单独安装，按 [reply 安装说明](skills/install-devenv/references/reply.md) 添加本仓库的插件市场。Codex 使用[原生插件管理命令](https://developers.openai.com/codex/cli/reference)，OMP 使用 `omp plugin install --scope user reply@ailurus-skills`。

[reply](plugins/reply/) 通过 Codex 的 SessionStart 和 UserPromptSubmit 钩子、OMP 的会话事件和 before_agent_start 扩展在每轮应用当前档位。它只传递表达要求，不裁剪生成结果。Codex 按会话 ID 保存档位，OMP 随会话分支恢复。OMP 状态栏显示当前档位（如 `reply: normal`），切到 `off` 时隐藏。两个工具共享用户级的 `ailurus-reply/default`，更改默认值不切换现有会话。

## 历史与参考

[历史技能](skills/archive/)保留原文和配套资源，归档入口为 `SKILL.archived.md`。旧版 `apply-preferences` 用户可按 [迁移说明](skills/install-devenv/references/reply.md) 处理已有配置。

参考库的本地副本放在 `ref/`，不随仓库提交。

- [mattpocock/skills](https://github.com/mattpocock/skills)
- [backnotprop/pstack](https://github.com/backnotprop/pstack)
- [obra/superpowers](https://github.com/obra/superpowers)
- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)

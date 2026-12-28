# Skills

## Git 操作

[git](skills/git/SKILL.md) 支持更新代码、合并分支、生成提交信息、提交、推送、创建分支和工作树。可以单独调用或组合使用，例如“只生成暂存区的提交信息”“把 `feature/reconnect` 合并到 `main` 并推送”“更新当前分支后，为 `feature/reconnect` 创建工作树”。

提交信息格式、合并方式、工作树和分支创建规则优先采用 `.agents/rule/git-rules.md`，再查目标工作树根目录的 `AGENTS.md`、`Agents.md`、`AGENTS.local.md`、`Agents.local.md`，未规定的部分沿用技能默认方案。

发送“创建默认 Git 规则”即可用[默认模板](skills/git/assets/git-rule.md)生成 `.agents/rule/git-rules.md`，已有文件会保留。你可以直接编辑它，也可以说“修改项目 Git 规则，要求合并时保留合并提交，工作树统一放在 `../worktrees/`”。单次操作的参数不会写入项目规则。

## 开发环境

在 CC Switch 中分别安装下列技能的完整目录，再由能访问目标用户配置的 Agent 执行。安装技能本身不会更改开发环境。

| 技能                                             | 示例                   | 行为                                                                                                                                                                   |
| ------------------------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [install-devenv](skills/install-devenv/SKILL.md) | 安装开发环境           | 默认给 Codex 和 OMP 安装 [Ponytail](skills/install-devenv/references/ponytail.md) 及配套技能、[reply 插件](skills/install-devenv/references/reply.md)和 [Git 操作技能](skills/git/SKILL.md)。保留已有设置。 |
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

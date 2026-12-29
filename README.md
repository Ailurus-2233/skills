# Skills

## 按需求分流

`install-devenv` 默认安装 [work](skills/work/SKILL.md)。在 OMP 输入 `/work` 加需求，例如 `/work 定位并修复重连故障，独立验收通过后提交，不推送`。它按任务依次调用可用技能，保留授权范围和停止条件。也可直接说「用 work 处理……」。`/working` 仍用于设置工作档位。

## 需求澄清

[clarify](skills/clarify/SKILL.md) 先查现有项目，再与需求方分轮讨论影响业务结果的选择。每轮推荐 3 问，最多 5 问。只要求讨论时停在需求结论，未采纳的建议不进入开发范围。

例如「用 clarify lite 帮我看看自动重连有没有明显遗漏」或「全面梳理设备断线场景，先别写代码」。探索档位只影响当前任务的可选建议，必要的业务和安全问题始终保留。

| 档位 | 主动探索范围 |
| --- | --- |
| `off` | 不提可选改善 |
| `lite` | 当前目标累计最多 1 项明显遗漏 |
| `normal`（默认） | 当前目标累计最多 3 项直接关联的改善，不递归扩展 |
| `deep` | 每轮最多 5 项，可分析替代方案和长期影响 |

## 技术方案设计

[design](skills/design/SKILL.md) 支持功能设计、架构分析、技术选型、接口与状态建模、交互草图和方案审查。简单改动沿用已有做法，复杂开发遇到重大技术决策时再按需设计。有实际取舍时比较 2～3 个可行方案，说明推荐依据、代价和验证方法。

例如「用 design lite 设计配置项的加载方式」或「深入讨论多设备通信架构，先不改代码」。默认 `auto`，也可指定 `lite`、`normal` 或 `deep`。仅讨论时在对话中交付，不自动写文档或执行原型。要求设计并实施时沿用确认的范围继续开发。

## 功能开发与验收

`install-devenv` 默认安装 `clarify`、`design`、`implement`、`debug` 和 `verify`。各技能均可独立使用，无需安装 Engineering 或 Working。使用 CC Switch 时复制完整技能目录。

要求新增功能、按方案开发或继续未完成的功能时，支持技能发现的宿主可按意图选用 `implement`，也可直接点名。Implement 不受 Working 档位影响。实施时结合 Ponytail 控制实现复杂度，按 Engineering 指引检查工程风险。默认不创建进度文件、工作树或提交。

| 技能 | 示例 | 行为 |
| --- | --- | --- |
| [implement](skills/implement/SKILL.md) | 按需求实现记住上次选择的设备 | 从使用入口到重启恢复，补齐实现并验证 |
| [debug](skills/debug/SKILL.md) | 排查重连后旧数据覆盖新数据的原因，先别改代码 | 对齐连接代次和回调顺序，给出根因证据或尚缺的关键观察 |
| [verify](skills/verify/SKILL.md) | 验收断线重连，确认旧响应晚到不会覆盖新值 | 对照验收条件检查实际结果，分清通过、失败与未验证项 |

### 故障诊断与修复

开发中直接反馈故障，`debug` 默认定位、修复并回归验证。只问原因或明确先别改时保持只读。紧急恢复与根因修复分别报告。没有新证据不叠加补丁，同一方向连续两次修复失败后重新调查。

例如「用 debug deep 调查现场程序偶发卡死」或「用 debug lite 修复配置保存错误」。档位只影响调查深度。修复时沿用当前 Ponytail 和 Engineering 指引。按故障需要读取 C#、WPF、Avalonia、EF Core 或工业控制专项，现场问题可生成采集步骤和交接说明。

### 独立验收

[verify](skills/verify/SKILL.md) 从有效需求提取验收条件，核实实际版本、用户可见结果及必要副作用。单独验收只报告差异。已授权开发或修复时，处理后重验原失败条件及受影响路径，复用仍有效的证据。仅要求方案或清单时不执行。

例如「用 verify lite 核实重启后配置是否生效」「用 verify deep 验收多设备重连，区分模拟与实机结果」或「给现场人员准备验收清单」。Working 只调整额外场景和证据检查深度，所有指定条件均须覆盖。默认在对话中交付，按要求保存正式报告。

## 工作记录与周报

`install-devenv` 默认安装 [summary](skills/summary/SKILL.md)。可记录单个会话，合并多个会话的共同成果，或根据任务记录和实际提交的代码生成周报。例如「记录本次设备重连任务」或「结合项目提交整理上周周报」。

优先使用本次指定的目录，其次采用适用规则，默认根目录为 `~/.agents/summary`。每月首个周一开始 `week1`，跨月的一周按周一归档。周一至周日对应 `day1` 至 `day7`。例如 2026 年 1 月 5 日的任务记录为 `2026/01/week1/day1-设备断线重连.md`，同目录周报为 `202601-week1.md`。重复生成时保留手写备注。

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
| [install-devenv](skills/install-devenv/SKILL.md) | 安装开发环境 | 默认给 Codex 和 OMP 安装 [Ponytail](skills/install-devenv/references/ponytail.md) 及配套技能、[reply、engineering 和 working](skills/install-devenv/references/reply.md)、[git](skills/git/SKILL.md)、[rules](skills/rules/SKILL.md)、[五个开发技能](#功能开发与验收)、[summary](#工作记录与周报) 和 [work](#按需求分流)。保留已有设置。 |
| [update-devenv](skills/update-devenv/SKILL.md) | 检查或更新开发环境 | 按原来源升级，按安装清单补齐缺少的默认独立技能及 OMP 的 `/work` 命令。保留本地修改和禁用项，不补装插件。仅检查时只报告，点名时只处理指定项。 |

可以限定范围，例如“只给 OMP 安装 reply”“只更新 Codex 的 Ponytail”。插件内的技能随插件升级。其他工具见[各宿主入口](skills/install-devenv/references/agent-targets.md)。

## Working 共享工作档位

`install-devenv` 默认安装 [Working](plugins/working/skills/working/SKILL.md)，首次默认 `auto`。它为已使用的开发技能提供共享偏好，不自动调用技能，也不改变授权、回复篇幅或工程检查要求。单次明确指定优先，例如共享 `deep` 时仍能用 `design lite` 或 `clarify off`，不改会话设置。

| 档位 | Clarify | Design | Debug、Verify |
| --- | --- | --- | --- |
| `auto` | 沿用原偏好，缺省 `normal` | 根据影响与不确定性选择 | 按任务和风险判断 |
| `lite` | 累计 1 项 | 局部行为和验证 | 聚焦直接路径与必要证据 |
| `normal` | 累计 3 项 | 相关模块与契约 | 覆盖相关调用方和边界 |
| `deep` | 每轮最多 5 项 | 系统依赖、兼容与恢复 | 深入分析间接影响、反例和失败路径 |

通过同一市场安装 `working@ailurus-skills`，见[安装说明](skills/install-devenv/references/reply.md)。OMP 用 `/working deep`，Codex 用 `$working:working deep`，也可单独发送 `working deep`。`working status` 查询当前和默认档位，`working default normal` 仅修改后续新会话默认值，`working auto` 恢复按任务判断。OMP 状态栏显示 `W auto` 等当前档位。新会话默认值在同一用户环境下通过 `ailurus-working/default` 共享，当前选择在 OMP 随会话分支恢复，在 Codex 按会话隔离。

## 实现、工程和回复档位

Ponytail 控制实现范围，首次默认 `full`。reply 控制回复篇幅，首次默认 `normal`。Engineering 控制工程要求，首次默认 `normal`。三个插件可独立关闭。安装完成后开启新会话，Codex 需能运行 Node.js 并在 `/hooks` 审核信任钩子。不要单独安装插件内部的 `SKILL.md` 来代替插件。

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

OMP 状态栏用 `📄 normal` 显示 Reply 档位，用 `⚙  normal` 显示 Engineering 档位。任一插件切到 `off` 时隐藏对应图标和档位。

[reply](plugins/reply/) 通过 Codex 的 SessionStart 和 UserPromptSubmit 钩子、OMP 的会话事件和 before_agent_start 扩展在每轮应用当前档位。它只传递表达要求，不裁剪生成结果。Codex 按会话 ID 保存档位，OMP 随会话分支恢复。两个工具共享用户级的 `ailurus-reply/default`，更改默认值不切换现有会话。

### Engineering 工程档位

[Engineering 1.0.0](plugins/engineering/skills/engineering/SKILL.md) 与 reply 共用 `ailurus-skills` 市场。按[安装说明](skills/install-devenv/references/reply.md) 添加市场后，可用 `codex plugin add engineering@ailurus-skills` 或 `omp plugin install --scope user engineering@ailurus-skills` 单独安装。安装不创建规则文件。

| 操作 | Codex | OMP |
| --- | --- | --- |
| 查看当前设置 | `$engineering status` | `/engineering status` |
| 列出专项及标识 | `$engineering list` | `/engineering list` |
| 切换本会话档位 | `$engineering <mode>` | `/engineering <mode>` |
| 设置新会话默认档位 | `$engineering default <mode>` | `/engineering default <mode>` |
| 调整专项 | `$engineering rule <slug> <选项>` | `/engineering rule <slug> <选项>` |

`<mode>` 可选 `lite`、`normal`、`strict`、`off`。例如 `/engineering strict` 将本会话切到严格档。`<slug>` 使用 `list` 列出的标识，专项选项为 `auto`（默认）、`strict` 或 `off`。

## 历史与参考

[历史技能](skills/archive/)保留原文和配套资源，归档入口为 `SKILL.archived.md`。旧版 `apply-preferences` 用户可按 [迁移说明](skills/install-devenv/references/reply.md) 处理已有配置。

参考库的本地副本放在 `ref/`，不随仓库提交。

- [mattpocock/skills](https://github.com/mattpocock/skills)
- [backnotprop/pstack](https://github.com/backnotprop/pstack)
- [obra/superpowers](https://github.com/obra/superpowers)
- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)

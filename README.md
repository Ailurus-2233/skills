# Skills

本仓库的自有技能已全部[归档](skills/archive/)，当前没有可供 CC Switch 安装的技能。归档保留原分类、正文和配套文件，入口统一命名为 `SKILL.archived.md`。

仓库归档不会停用 CC Switch 已安装的副本。`ref/` 下的上游参考库仅保存在本地，不随仓库分发。

[开发偏好模板](templates/global/AGENTS.md)仍可单独查阅。

<details>
<summary>历史技能索引与调用示例（已停用）</summary>

| 场景                                                  | 示例                                         |
| ----------------------------------------------------- | -------------------------------------------- |
| [analyze](skills/archive/investigation/analyze/SKILL.archived.md)      | 找到重连后状态未更新的原因，先不改代码       |
| [implement](skills/archive/implementation/implement/SKILL.archived.md) | 修复重复订阅，严格控制改动，详细解释验证结果 |
| [project](skills/archive/agent-tooling/project/SKILL.archived.md)      | 找出项目特有的构建约束，先给规范建议         |
| [review](skills/archive/review/review/SKILL.archived.md)               | 深度检查暂存改动的线程安全，简短报告         |
| [commit](skills/archive/git/commit/SKILL.archived.md)                  | 只生成提交信息，或按业务目的拆分并本地提交   |
| [summary](skills/archive/collaboration/summary/SKILL.archived.md)      | 按本周实际交付写周报，合并返工记录           |
| [grilling](skills/archive/planning/grilling/SKILL.archived.md)         | 分轮明确断线恢复策略                         |
| [handoff](skills/archive/collaboration/handoff/SKILL.archived.md)      | 为新会话整理当前进度和下一步                 |

实现档位 lite / **full** / ultra 与输出档位 brief / **normal** / detail 独立。可说“这次简单说”“本会话详细解释”“这个项目默认严格控制改动”。复杂需求只有关键方向未定时才邀请 grilling，同意后讨论并回到实施，拒绝则继续正常决策。

[旧入口归档](skills/archive/scenario-migration/)保留历史实现。trace-feature 和 diagnosing-bugs 的调查归 analyze，修复归 implement。code-review、commit-message 分别换为 review、commit。to-spec、to-tickets、implement-spec 退出日常流程，已有材料可直接交给 implement。

### 需求与规划

| 技能                                            | 用途                                   | 调用示例                                              |
| ----------------------------------------------- | -------------------------------------- | ----------------------------------------------------- |
| [wayfinder](skills/archive/planning/wayfinder/SKILL.archived.md) | 绘制决策地图，或跨会话推进一个未决问题 | `/wayfinder 结合 调研.md，推进并更新 路线.md 中的 Q2` |

### 调研、功能追踪与故障定位（`skills/archive/investigation/`）

| 技能                                               | 用途                                        | 调用示例                                   |
| -------------------------------------------------- | ------------------------------------------- | ------------------------------------------ |
| [research](skills/archive/investigation/research/SKILL.archived.md) | 对照一手资料调研，按需保存带引用的 Markdown | `/research 根据官方文档查明这个接口的限制` |

### 架构设计、评估与原型（`skills/archive/design/`）

| 技能                                                                                  | 用途                                                 | 调用示例                                                                                                                                         |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [domain-modeling](skills/archive/design/domain-modeling/SKILL.archived.md)                             | 领域词汇纪律：`.adev/GLOSSARY.md` 词汇表与 ADR       | `/domain-modeling 统一这个项目里“设备”和“通道”的含义`                                                                                            |
| [codebase-design](skills/archive/design/codebase-design/SKILL.archived.md)                             | 设计类型、接口与状态归属，按真实调用场景比较备选方案 | `/codebase-design 两个窗口共享重连状态，比较轮询和订阅接口`                                                                                      |
| [engineering-principles](skills/archive/design/engineering-principles/SKILL.archived.md)               | 按决策查阅 24 条工程原则，也可在其他技能内点名       | `/engineering-principles 用 attack-the-premise 分析两次延长超时仍失败的重连问题`                                                                 |
| [improve-codebase-architecture](skills/archive/design/improve-codebase-architecture/SKILL.archived.md) | 讨论局部改进方案，或走查代码库并比较候选模块         | `/improve-codebase-architecture 两个页面的在线状态不一致，怎么改最小？` 或 `/improve-codebase-architecture 走查代码库，列出值得收拢的模块和依据` |
| [prototype](skills/archive/design/prototype/SKILL.archived.md)                                         | 一次性代码回答设计问题（逻辑/状态模型或 UI）         | `/prototype 用最小原型验证重连状态机`                                                                                                            |

### 代码审查与验收（`skills/archive/review/`）

| 技能                                                | 用途                                                               | 调用示例                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| [check-result](skills/archive/review/check-result/SKILL.archived.md) | 核对版本和工况，逐项给出通过、未通过或证据不足的依据及整体验收结论 | `/check-result 对照 导出需求.md 和 现场记录.md 判断 1.8.3 能否验收` |

### 版本控制与 PR（`skills/archive/git/`）

| 技能                                                                       | 用途                                         | 调用示例                                                          |
| -------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------- |
| [resolving-merge-conflicts](skills/archive/git/resolving-merge-conflicts/SKILL.archived.md) | 按两侧意图逐 hunk 解决合并/rebase 冲突并验证 | `/resolving-merge-conflicts 处理当前 rebase 的冲突并运行相关检查` |
| [pr](skills/archive/git/pr/SKILL.archived.md)                                               | 写 PR 描述：行为变化、实际验证证据与合并影响 | `/pr 根据当前 diff 和验证记录写 PR 描述`                          |

### 任务导航、沟通与交接（`skills/archive/collaboration/`）

| 技能                                                         | 用途                                                                | 调用示例                                                          |
| ------------------------------------------------------------ | ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [ask](skills/archive/collaboration/ask/SKILL.archived.md)                     | 按期望产物推荐一个入口                                              | `/ask 我想弄清重连后谁刷新界面，该用哪个？`                       |
| [wait-what](skills/archive/collaboration/wait-what/SKILL.archived.md)         | 没听懂时的重讲纠正器                                                | `/wait-what 用项目术语重新解释刚才的结论`                         |
| [parallel-work](skills/archive/collaboration/parallel-work/SKILL.archived.md) | 分片执行并汇总覆盖情况，或对同一问题独立出方案、比较并验证          | `/parallel-work 分别核查三个机型的配置兼容性，汇总结果和未覆盖项` |
| [wizard](skills/archive/collaboration/wizard/SKILL.archived.md)               | 只有人能走的步骤（厂商软件/授权/驱动/下载程序）生成 PowerShell 向导 | `/wizard 为需要人工完成的驱动配置生成 PowerShell 向导`            |

### Agent 配置、技能编写与复盘（`skills/archive/agent-tooling/`）

| 技能                                                                   | 用途                                                       | 调用示例                                                         |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| [migrate-workflow](skills/archive/agent-tooling/migrate-workflow/SKILL.archived.md)     | 迁移旧仓库规则，在根 AGENTS.md 登记历史文档入口            | `/migrate-workflow 迁移当前仓库的旧规则，保留原有工单和验收资料` |
| [writing-for-agents](skills/archive/agent-tooling/writing-for-agents/SKILL.archived.md) | 写 skill / AGENTS.md 等 agent 文档的参考（维护本仓库时用） | `/writing-for-agents 精简这段写给 agent 的仓库指令`              |
| [retro](skills/archive/agent-tooling/retro/SKILL.archived.md)                           | 显式复盘会话，提出环境改进建议；不自动新增测试、CI 或规则  | `/retro 复盘这次会话中重复返工的原因`                            |



### 已归档（`skills/archive/`）

| Skill                                                                                                                                                    | 状态                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [workflow 整组](skills/archive/workflow/)                                                                                                                | 已归档原工作流的剩余 8 个技能及配套模板，当前用法见上方功能分类。 |
| `deep-read`                                                                                                                                              | 已停用，保留技能正文及配套参考文件，仅供历史查阅。                |
| `to-questionnaire`                                                                                                                                       | 已停用，移入归档，不再参与工作流。                                |
| `triage`（[工作流版](skills/archive/triage/workflow/SKILL.archived.md)、[独立版](skills/archive/triage/standalone/SKILL.archived.md)）                   | 已归档，工单直接使用项目既有状态。                                |
| `setup-devenv`（[工作流版](skills/archive/setup-devenv/workflow/SKILL.archived.md)、[独立版](skills/archive/setup-devenv/standalone/SKILL.archived.md)） | 已归档。各项目自行决定开发与验证约定。                            |
| [grill-me](skills/archive/grill-me/SKILL.archived.md)、[grill-with-docs](skills/archive/grill-with-docs/SKILL.archived.md)                               | 讨论入口已统一为 `grilling`。                                     |

</details>

## 本仓库工作资料

本仓库使用 `.adev/` 保存本地工作资料。

本仓库的任务辅助产物按所属 ticket 和保留期限存放：

| 产物                             | 有 ticket                                | 无 ticket               |
| -------------------------------- | ---------------------------------------- | ----------------------- |
| 临时脚本、过程日志（可随时清理） | `.adev/<类型>/<yyyy-mm>/<描述>/temp/`    | `.adev/temp/<desc>/`    |
| 持久化辅助脚本                   | `.adev/<类型>/<yyyy-mm>/<描述>/scripts/` | `.adev/scripts/<desc>/` |

正式验收证据与累计回归测试不放在可清理目录；持久化脚本仍随 `.adev/` 保留本地。

本仓库直接用工单的“状态”字段跟踪进展：常规实现依次为 `ready-for-agent` → `in-progress` → `awaiting-verification` → `done`；信息不足时用 `needs-info`，维护者决定不做时用 `wontfix`。其他仓库沿用自己的状态名。

分类 ADR 同时提供工作索引：链接实际工作目录与依据，显示当前状态、工单进度、待办和更新时间。状态随发布、实现、验收、修复与完成从权威记录刷新；其他关联 ADR 链接此索引，不重复维护工作状态。

工作资料按 `.adev/<类型>/<yyyy-mm>/<描述>/` 组织。类型由项目 ADR 定义：`feature` 为新功能、`performance` 为性能优化、`repair` 为问题修复；年月取工作首次建立的年月，跨月继续沿用原目录。目录内保存 `spec.md`、`issues/<编号-名称>.md`、`acceptance/<编号-名称>.md`，所有工单共用 `test/` 中的一个测试项目。每张工单推进时，本次用例与此前所有已验收用例必须通过累计回归；此前明确构造在单元测试项目中的测试仍沿用原项目并纳入回归。

## 参考来源

以下版本为本次对照的本地副本，放在 Git 忽略的 `ref/` 中。核心技能无需安装这些插件。

| 参考库                                                                          | 借鉴与调整                                                                                                                                                                |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [mattpocock/skills](https://github.com/mattpocock/skills) · 688f28b             | 分轮澄清、对照需求与规范审查。省去固定并行分工和工单前置步骤。                                                                                                            |
| [backnotprop/pstack](https://github.com/backnotprop/pstack) · 8b6f0a1           | 追查隐含消费者，用反例核实风险。已有[工程原则索引](skills/archive/design/engineering-principles/SKILL.archived.md)基于 a9eca6c，保留[许可](skills/archive/design/engineering-principles/LICENSE)。 |
| [obra/superpowers](https://github.com/obra/superpowers) · 522986d               | 交付结论对应实际证据，按风险验证，保留 Windows、C# 桌面和设备现场边界。                                                                                                   |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) · c018488 | 最小完整改动和三档实现偏好。本仓库单独控制输出篇幅，不依赖插件钩子。                                                                                                      |

### Ponytail 在 AI 编程中的用法

Ponytail 通过技能指令和会话钩子影响模型的实现选择。它先让模型查清调用方、测试、配置和数据风险，再依次考虑复用项目代码、平台能力、已安装的依赖，最后才写新代码。它不强制限制代码行数。

例如，两个设备页面都把超时误报为成功。先查共享结果解析器的所有调用方，确认各设备的超时语义一致后，在解析器修一次，补上超时回归用例，再检查两个页面。无需为此引入通用重试框架。设备校准、安全校验和防止数据丢失的错误处理必须保留。

**在 Codex 中试用**（按上游 5.4.0 的[安装说明](https://github.com/DietrichGebert/ponytail/blob/c018488/INSTALL.md)）

```powershell
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail
```

确保 Codex 能从 PATH 找到 Node.js，在 `/hooks` 中检查并信任插件钩子，再新开会话。仅将仓库放在 `ref/` 下不会启用插件。

| 场景         | Codex 调用与行为                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| 控制实现范围 | `$ponytail:ponytail full` 默认选最小完整方案。换成 `lite` 时按原要求实现并提示更小方案，`ultra` 会先质疑缺乏依据的需求，`off` 关闭。 |
| 提交前审查   | `$ponytail:ponytail-review staged` 检查暂存差异中的缺陷、安全、性能、测试缺口和可删代码。全库检查用 `$ponytail:ponytail-audit`。     |
| 追踪临时方案 | 在代码中写明 `shortcut: 当前限制，何时升级`，再用 `$ponytail:ponytail-debt` 只读汇总。它只能发现已标记的取舍。                       |
| 从任务到 PR  | `$ponytail:ponytail-task-to-pr` 会创建 GitHub PR、发布审查评论并迭代修复，需要远端写权限，不自动合并。仅做本地工单时可跳过。         |
| 查看收益     | `$ponytail:ponytail-gain` 展示上游基准数据，不能据此推算当前项目节省的时间或费用。                                                   |

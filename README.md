# Skills

个人常用 Skill 仓库，用于规范日常开发流程。参考社区优秀的开源 Skill 实现，逐步沉淀自己的工程实践。

## 目录结构

```
.
├── skills/                  # 正式可用的 Skill
│   ├── planning/           # 需求与规划
│   ├── investigation/      # 调研、功能追踪与故障定位
│   ├── design/             # 架构设计、评估与原型
│   ├── implementation/     # 代码实现与缺陷修复
│   ├── review/             # 代码审查与验收
│   ├── git/                # 版本控制与 PR
│   ├── collaboration/      # 任务导航、沟通与交接
│   ├── agent-tooling/      # Agent 配置、技能编写与复盘
│   ├── in-progress/         # 编写中，尚未定稿
│   └── archive/             # 已废弃，仅保留存档
├── .adev/                   # 本地工作流配置、词汇、ADR、工单（Git 忽略）
├── docs/                    # 其他设计说明、使用笔记
├── ref/                     # 参考的开源 Skill（不入库，见 .gitignore）
└── README.md
```

## 当前 Skill

下列 `.adev/` 布局是本仓库采用的本地工单约定。其他项目沿用自己的构建、验证和协作方式，可以直接使用独立技能。

本仓库的任务辅助产物按所属 ticket 和保留期限存放：

| 产物 | 有 ticket | 无 ticket |
| --- | --- | --- |
| 临时脚本、过程日志（可随时清理） | `.adev/<类型>/<yyyy-mm>/<描述>/temp/` | `.adev/temp/<desc>/` |
| 持久化辅助脚本 | `.adev/<类型>/<yyyy-mm>/<描述>/scripts/` | `.adev/scripts/<desc>/` |

正式验收证据与累计回归测试不放在可清理目录；持久化脚本仍随 `.adev/` 保留本地。

本仓库直接用工单的“状态”字段跟踪进展：常规实现依次为 `ready-for-agent` → `in-progress` → `awaiting-verification` → `done`；信息不足时用 `needs-info`，维护者决定不做时用 `wontfix`。其他仓库沿用自己的状态名。

分类 ADR 同时提供工作索引：链接实际工作目录与依据，显示当前状态、工单进度、待办和更新时间。状态随发布、实现、验收、修复与完成从权威记录刷新；其他关联 ADR 链接此索引，不重复维护工作状态。

工作资料按 `.adev/<类型>/<yyyy-mm>/<描述>/` 组织。类型由项目 ADR 定义：`feature` 为新功能、`performance` 为性能优化、`repair` 为问题修复；年月取工作首次建立的年月，跨月继续沿用原目录。目录内保存 `spec.md`、`issues/<编号-名称>.md`、`acceptance/<编号-名称>.md`，所有工单共用 `test/` 中的一个测试项目。每张工单推进时，本次用例与此前所有已验收用例必须通过累计回归；此前明确构造在单元测试项目中的测试仍沿用原项目并纳入回归。

按本次要交付的结果选择技能。

需要工程原则时，可在 CC Switch 中将 `engineering-principles` 与常用技能一起启用。现有技能按名称引用它；单独分发时复制整个 `engineering-principles/` 目录，保留其中的 `references/`。只启用一个业务技能也可以照其原步骤工作。

给技能传入文件时，相对链接从引用它的文件所在目录解析。`to-spec`、`to-tickets` 和 `check-result` 默认在对话中交付；要保存时再指定输出路径。

### 需求与规划（`skills/planning/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [grilling](skills/planning/grilling/SKILL.md) | 分轮讨论取舍，在对话中确认决定、理由和未决问题 | `/grilling 根据 方案.md，和我讨论第一版是否支持离线使用` |
| [wayfinder](skills/planning/wayfinder/SKILL.md) | 绘制决策地图，或跨会话推进一个未决问题 | `/wayfinder 结合 调研.md，推进并更新 路线.md 中的 Q2` |
| [to-spec](skills/planning/to-spec/SKILL.md) | 整理需求、验收方式和未决项 | `/to-spec 根据 反馈.md 和刚才的决定，写入 导出需求.md` |
| [to-tickets](skills/planning/to-tickets/SKILL.md) | 从需求或 spec 整理任务和验收点，默认一项；按独立交付、决策或阶段验证的需要拆分 | `/to-tickets 根据 导出需求.md 列任务和验收点` |

### 调研、功能追踪与故障定位（`skills/investigation/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [research](skills/investigation/research/SKILL.md) | 对照一手资料调研，按需保存带引用的 Markdown | `/research 根据官方文档查明这个接口的限制` |
| [trace-feature](skills/investigation/trace-feature/SKILL.md) | 追踪调用链与状态归属，从历史记录查设计理由，按实际场景讲解子系统 | `/trace-feature 我来接手重连模块，讲讲谁刷新按钮，以及当初为什么延迟刷新` |
| [diagnosing-bugs](skills/investigation/diagnosing-bugs/SKILL.md) | 从日志或复现定位故障，按要求修复并回归验证 | `/diagnosing-bugs 根据 现场日志.txt 查重连后状态未刷新的原因` 或 `/diagnosing-bugs 复现重连故障，修复并验证` |

### 架构设计、评估与原型（`skills/design/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [domain-modeling](skills/design/domain-modeling/SKILL.md) | 领域词汇纪律：`.adev/GLOSSARY.md` 词汇表与 ADR | `/domain-modeling 统一这个项目里“设备”和“通道”的含义` |
| [codebase-design](skills/design/codebase-design/SKILL.md) | 设计类型、接口与状态归属，按真实调用场景比较备选方案 | `/codebase-design 两个窗口共享重连状态，比较轮询和订阅接口` |
| [engineering-principles](skills/design/engineering-principles/SKILL.md) | 按决策查阅 24 条工程原则，也可在其他技能内点名 | `/engineering-principles 用 attack-the-premise 分析两次延长超时仍失败的重连问题` |
| [improve-codebase-architecture](skills/design/improve-codebase-architecture/SKILL.md) | 讨论局部改进方案，或走查代码库并比较候选模块 | `/improve-codebase-architecture 两个页面的在线状态不一致，怎么改最小？` 或 `/improve-codebase-architecture 走查代码库，列出值得收拢的模块和依据` |
| [prototype](skills/design/prototype/SKILL.md) | 一次性代码回答设计问题（逻辑/状态模型或 UI） | `/prototype 用最小原型验证重连状态机` |

### 代码实现与缺陷修复（`skills/implementation/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [implement](skills/implementation/implement/SKILL.md) | 实现一项明确需求并验证 | `/implement 实现 任务.md 的 T2` |
| [implement-spec](skills/implementation/implement-spec/SKILL.md) | 按依赖实施并集成指定批次 | `/implement-spec 实施 任务.md 中的 T1 和 T2，报告各项验证结果` |

### 代码审查与验收（`skills/review/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [code-review](skills/review/code-review/SKILL.md) | 审查 diff、提交或 PR，也可调查拟议变更的影响，用反例验证设计或补丁 | `/code-review 改名这个配置键会影响哪些已安装的机型？用旧配置验证` |
| [check-result](skills/review/check-result/SKILL.md) | 核对版本和工况，逐项给出通过、未通过或证据不足的依据及整体验收结论 | `/check-result 对照 导出需求.md 和 现场记录.md 判断 1.8.3 能否验收` |

### 版本控制与 PR（`skills/git/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [resolving-merge-conflicts](skills/git/resolving-merge-conflicts/SKILL.md) | 按两侧意图逐 hunk 解决合并/rebase 冲突并验证 | `/resolving-merge-conflicts 处理当前 rebase 的冲突并运行相关检查` |
| [commit-message](skills/git/commit-message/SKILL.md) | 生成中文 Conventional Commits 提交信息；直接调用只输出信息，流程收尾时用于提交 | `/commit-message 为当前暂存改动生成提交信息` |
| [pr](skills/git/pr/SKILL.md) | 写 PR 描述：行为变化、实际验证证据与合并影响 | `/pr 根据当前 diff 和验证记录写 PR 描述` |

### 任务导航、沟通与交接（`skills/collaboration/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [ask](skills/collaboration/ask/SKILL.md) | 按期望产物推荐一个入口 | `/ask 我想弄清重连后谁刷新界面，该用哪个？` |
| [wait-what](skills/collaboration/wait-what/SKILL.md) | 没听懂时的重讲纠正器 | `/wait-what 用项目术语重新解释刚才的结论` |
| [handoff](skills/collaboration/handoff/SKILL.md) | 把当前会话压缩成交接文档供新会话继续 | `/handoff 把当前调查进展整理给下一个会话` |
| [parallel-work](skills/collaboration/parallel-work/SKILL.md) | 分片执行并汇总覆盖情况，或对同一问题独立出方案、比较并验证 | `/parallel-work 分别核查三个机型的配置兼容性，汇总结果和未覆盖项` |
| [wizard](skills/collaboration/wizard/SKILL.md) | 只有人能走的步骤（厂商软件/授权/驱动/下载程序）生成 PowerShell 向导 | `/wizard 为需要人工完成的驱动配置生成 PowerShell 向导` |

### Agent 配置、技能编写与复盘（`skills/agent-tooling/`）

| 技能 | 用途 | 调用示例 |
| --- | --- | --- |
| [migrate-workflow](skills/agent-tooling/migrate-workflow/SKILL.md) | 迁移旧仓库规则，在根 AGENTS.md 登记历史文档入口 | `/migrate-workflow 迁移当前仓库的旧规则，保留原有工单和验收资料` |
| [writing-for-agents](skills/agent-tooling/writing-for-agents/SKILL.md) | 写 skill / AGENTS.md 等 agent 文档的参考（维护本仓库时用） | `/writing-for-agents 精简这段写给 agent 的仓库指令` |
| [retro](skills/agent-tooling/retro/SKILL.md) | 显式复盘会话，提出环境改进建议；不自动新增测试、CI 或规则 | `/retro 复盘这次会话中重复返工的原因` |

例如，可用 `/grilling` 讨论取舍，要求成稿时再用 `/to-spec`；也可直接把验收标准和现场反馈交给 `/check-result`。


### 已归档（`skills/archive/`）

| Skill | 状态 |
| ----- | ---- |
| [workflow 整组](skills/archive/workflow/) | 已归档原工作流的剩余 8 个技能及配套模板，当前用法见上方功能分类。 |
| `deep-read` | 已停用，保留技能正文及配套参考文件，仅供历史查阅。 |
| `to-questionnaire` | 已停用，移入归档，不再参与工作流。 |
| `triage`（[工作流版](skills/archive/triage/workflow/SKILL.archived.md)、[独立版](skills/archive/triage/standalone/SKILL.archived.md)） | 已归档，工单直接使用项目既有状态。 |
| `setup-devenv`（[工作流版](skills/archive/setup-devenv/workflow/SKILL.archived.md)、[独立版](skills/archive/setup-devenv/standalone/SKILL.archived.md)） | 已归档。各项目自行决定开发与验证约定。 |
| [grill-me](skills/archive/grill-me/SKILL.archived.md)、[grill-with-docs](skills/archive/grill-with-docs/SKILL.archived.md) | 讨论入口已统一为 `grilling`；需要需求文档时使用 `to-spec`。 |

## Skill 规范

每个 Skill 为一个独立目录，至少包含一个 `SKILL.md`。需要可复用执行资源时可以包含脚本模板；当前 `wizard` 提供 PowerShell 模板：

```
skills/<功能分类>/my-skill/
├── SKILL.md                 # 入口：名称、描述、触发条件、执行步骤
└── references/              # 可选：引用文档、模板、示例
```

`SKILL.md` 头部使用 YAML frontmatter：

```yaml
---
name: my-skill
description: 一句话说明做什么、何时触发
---
```

正文写清执行步骤与约束，引用文件按需加载，避免一次性塞入全部上下文。

## 生命周期

1. 在 `skills/in-progress/` 中起草、验证；
2. 稳定后按主要功能移入对应目录，在 README 的该分类下登记用途和调用示例；
3. 归档时将技能目录移入 `skills/archive/`，并把入口从 `SKILL.md` 改名为 `SKILL.archived.md`，让 CC Switch 在扫描仓库时跳过该技能。

## 对齐基准

工程原则取自本地 `backnotprop/pstack` 镜像的 `a9eca6c`，保留 24 个原则名，合并为一个可选装的中文索引。示例和证据边界按 C# 桌面端、Windows 上位机与现场验收改写；本仓库的独立技能承担任务调度。[上游镜像](https://github.com/backnotprop/pstack) · [许可](skills/design/engineering-principles/LICENSE)

同一版本的 `how`、`why`、`teach` 融入 `trace-feature`；`architect` 融入 `codebase-design`；`blast-radius`、`interrogate` 作为 `code-review` 的专项用法。`parallel-work` 吸收 `swarm` 的分片汇总与 `arena` 的同题择优，按宿主可用的执行方式工作。桌面端、模拟器与设备现场各自提供对应层面的证据。

本轮对照本地参考仓库 `mattpocock/skills` 的 `49dd158`（2026-10-09）；远端查询未成功，不将此版本宣称为远端最新。保留 C#／Windows、默认本地工单及手动验收适配；`deep-read` 继续归档。

## 参考来源

`ref/` 存放收集的开源 Skill 实现，仅作本地参考，已加入 `.gitignore` 不入库。

| 仓库                                                                                            | 说明                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [mattpocock/skills](https://github.com/mattpocock/skills)（`ref/skills/`，MIT）                 | 本仓库的主要参考：grilling 面试机制、to-spec / to-tickets / implement 主流程、两轴 code-review、wayfinder 决策地图等均移植自这里，并按 C# 工控/桌面端场景改造（去 TDD、本地 markdown 工单、手动验证回环）。原版面向 TypeScript Web 开发 + GitHub Issues。 |
| [CiferaTeam/deep-code-reader](https://github.com/CiferaTeam/deep-code-reader)（`ref/deep-code-reader/`，MIT） | 深读代码库产出认知 skill 的工具，核心是 ABC 闭卷考试验证循环（A 读源码写文档、B 读源码出题、C 只看文档答题）。已归档的 `deep-read` 移植自这里，产出改为仓库内 `.adev/analysis/` 文档 + AGENTS 指针，并增加 `.sln` 解决方案模式。                                |
| [obra/superpowers](https://github.com/obra/superpowers)（`ref/superpowers/`，MIT）              | Claude Code 的 skill 合集，deep-code-reader 依赖其中的 writing-skills 格式规范；本仓库以自有 `writing-for-agents` 替代该依赖。                                                                                                                       |

---
name: install-devenv
description: 用户要求初始化 Agent 开发环境、安装 Ponytail、reply、engineering、working、git、rules、clarify、design、implement、debug、verify、summary、work 或应用全局开发偏好时使用。按宿主安装缺少的插件和技能。已有组件升级交给 update-devenv。
---

# 安装开发环境

在当前用户环境直接执行安装，不能只展示命令。安装此技能本身不触发部署。默认目标为 Codex 和 OMP，点名时仅处理指定的工具、配置档和组件。“所有已安装的 Agent”仅包含可核实已安装的宿主，不代装宿主或系统运行时。

## 默认安装清单

| 组件 | 来源与安装方式 | 首次默认值 |
| --- | --- | --- |
| Ponytail 和随附技能 | [官方插件](references/ponytail.md) | `full` |
| reply 回复档位 | [本仓库插件](references/reply.md) | `normal` |
| engineering 工程档位 | [本仓库插件](references/reply.md) | `normal`，专项 `auto` |
| working 共享工作档位 | [本仓库插件](references/reply.md) | `auto` |
| Git 操作技能 | [git](#安装独立技能) | 不执行 Git 操作 |
| 规则管理技能 | [rules](#安装独立技能) | 不创建个人或项目规则 |
| 开发技能 | [clarify、design、implement、debug、verify](#安装独立技能) | 仅安装，不启动开发任务 |
| 工作记录与周报 | [summary](#安装独立技能) | 安装时不生成工作记录或周报 |
| 需求分流 | [work](#安装独立技能) | OMP 同时提供 `/work` 命令 |

1. 确认目标工具版本、用户作用域、实际配置目录。区分 Windows、WSL 和远程主机。通过宿主的插件、市场、技能列表查已安装项，检查命名空间和实际来源。标记为禁用的组件保留禁用状态，明确要求启用时再启用。同名异源或本地修改不覆盖。
2. 逐项读取对应安装说明并执行缺少的步骤。复用已有市场与插件，不重复安装插件已提供的技能，不升级已有组件，不运行新装的审查、提交或 PR 技能。不要因一个目标缺少命令、权限或需要交互而跳过其他独立目标。
3. 只在用户明确指定时修改默认值。已有默认和会话选择优先保留。各插件档位互不影响。安装不创建个人或项目规则，不向全局规则写入插件指令。旧版 `apply-preferences` 的迁移见 [reply 安装说明](references/reply.md)。
4. 安装后核对已安装版本、启用状态、技能和命令来源。区分已安装、已可用、保留原状、待授权、失败和不支持。列出必要的重启或信任操作。只有真实加载或执行过的功能才能报告已验证。

## 安装独立技能

1. 默认安装 `git`、`rules`、`clarify`、`design`、`implement`、`debug`、`verify`、`summary` 和 `work`。点名时只处理指定项，不连带安装其他技能或插件。先查宿主已发现的技能和用户级目录。已安装或已禁用则保留。同名异源或目录残缺时说明冲突，不覆盖。共享目录安装一次后重新检查其他宿主。
2. 复制本仓库的完整 `skills/<技能名>/`。若仅有安装技能，从 [Ailurus-2233/skills](https://github.com/Ailurus-2233/skills) 的 `main` 分支在临时目录取得对应目录。核对 `SKILL.md` 及相对引用，保留入口引用的全部 `references/` 资料，包括 `debug` 和 `verify` 各自的 `references/extensions/` 专项。`rules` 必须包含 `references/` 和 `templates/`。
3. Codex 使用 `~/.agents/skills/<技能名>/`，OMP 使用[当前配置档](references/agent-targets.md)的 `agent/skills/<技能名>/`（默认 `~/.omp/agent/skills/<技能名>/`）。其他宿主使用其用户级技能目录。
4. OMP 安装范围包含 `work` 时，即使技能已存在也要核对 `/work`。仅对来源已确认且启用的 `work`，在命令和文件均缺失时将该技能的 `omp/work.md` 复制到当前配置档的 `agent/commands/work.md`。同名冲突时保留原状并说明可使用 `/skill:work`。
5. 核对各技能的来源和资源，OMP 用 `omp skill list --json`，Codex 用新会话的 `/skills`。安装 OMP 的 `work` 后在新会话核对命令和技能均可发现。不执行 Git 业务操作，不初始化规则文件。

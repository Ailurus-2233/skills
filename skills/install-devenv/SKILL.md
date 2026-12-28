---
name: install-devenv
description: 用户要求初始化 Agent 开发环境、安装 Ponytail、reply 或 Git 操作技能，或应用全局开发偏好时使用。按宿主安装缺少的插件和技能。已有组件升级交给 update-devenv。
---

# 安装开发环境

在当前用户环境直接执行安装，不能只展示命令。安装此技能本身不触发部署。默认目标为 Codex 和 OMP，点名时仅处理指定的工具、配置档和组件。“所有已安装的 Agent”仅包含可核实已安装的宿主，不代装宿主或系统运行时。

## 安装清单

| 组件 | 来源与安装方式 | 首次默认值 |
| --- | --- | --- |
| Ponytail 和随附技能 | [官方插件](references/ponytail.md) | `full` |
| reply 回复档位 | [本仓库插件](references/reply.md) | `normal` |
| Git 操作技能 | [本仓库独立技能](#安装-git-操作技能) | 不创建项目规则 |

1. 确认目标工具版本、用户作用域、实际配置目录。区分 Windows、WSL 和远程主机。通过宿主的插件、市场、技能列表查已安装项，检查命名空间和实际来源。标记为禁用的组件保留禁用状态，明确要求启用时再启用。同名异源或本地修改不覆盖。
2. 逐项读取对应安装说明并执行缺少的步骤。复用已有市场与插件，不重复安装插件已提供的技能，不升级已有组件，不运行新装的审查、提交或 PR 技能。不要因一个目标缺少命令、权限或需要交互而跳过其他独立目标。
3. 只在用户明确指定时修改默认值。已有默认和会话选择优先保留。两个组件的档位互不影响。原生插件生效后不再向全局规则写入同一套指令。旧版 `apply-preferences` 的迁移见 [reply 安装说明](references/reply.md)。
4. 安装后核对已安装版本、启用状态、技能和命令来源。区分已安装、已可用、保留原状、待授权、失败和不支持。列出必要的重启或信任操作。只有真实加载或执行过的功能才能报告已验证。

## 安装 Git 操作技能

1. 先查目标宿主已发现的 `git` 技能和用户级安装目录。已安装或已禁用则保留。多个宿主共用技能目录时先安装共享副本，再检查其他宿主，避免重复。遇到同名异源或残缺目录时说明冲突，不覆盖。
2. 使用本仓库的完整 `skills/git/` 目录。若仅安装了 `install-devenv`，从 [Ailurus-2233/skills](https://github.com/Ailurus-2233/skills/tree/main/skills/git) 的 `main` 分支在临时目录取得该目录。确认 `SKILL.md` 和 `assets/git-rule.md` 齐全后再复制，不能只复制入口文件。
3. Codex 使用 `~/.agents/skills/git/`，OMP 使用[当前配置档](references/agent-targets.md)的 `agent/skills/git/`（默认 `~/.omp/agent/skills/git/`）。其他宿主使用其用户级技能目录。只部署到已安装且在本次范围内的宿主。
4. 核对模板和技能来源，OMP 用 `omp skill list --json`，Codex 用新会话的 `/skills`。只安装技能，不执行 Git 业务操作，也不创建 `.agents/rule/git-rules.md`。

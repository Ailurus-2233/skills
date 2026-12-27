# 各工具的全局配置入口

`~` 指运行目标工具的用户主目录。下表为默认位置。使用目标工具实际生效的配置目录，区分 Windows、WSL、远程环境和不同配置档。无须访问表中的文档链接即可按默认路径部署。

## 直接合并 Markdown 文件

| 工具 | 默认目标 | 选择规则 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/guides/agents-md/) | `~/.codex/AGENTS.md` | `CODEX_HOME` 可指定目录。优先使用该目录中已有且非空的 `AGENTS.override.md`。 |
| OMP（Oh My Pi） | `~/.omp/agent/RULES.md` | 优先取 `PI_CODING_AGENT_DIR`，否则按 `OMP_PROFILE` 或 `PI_PROFILE` 选择 `~/.omp/profiles/<名称>/agent/`。 |
| [Pi](https://docs.pi.dev/latest/configuration) | `~/.pi/agent/AGENTS.md` | 目录按 `--agent-dir`、`PI_CODING_AGENT_DIR`、默认值取首个有效值。按 `AGENTS.override.md`、`AGENTS.md`、`AGENTS.MD`、`CLAUDE.md`、`CLAUDE.MD` 的顺序使用第一个已有文件，均无时创建 `AGENTS.md`。 |
| [Claude Code](https://code.claude.com/docs/en/claude-directory) | `~/.claude/CLAUDE.md` | 使用 `CLAUDE_CONFIG_DIR` 指定的目录（如有）。 |
| [OpenCode](https://opencode.ai/docs/instructions) | `~/.config/opencode/AGENTS.md` | 若正在沿用 Claude Code 的全局规则，按下文处理。 |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md) | `~/.gemini/GEMINI.md` | 留意自定义上下文文件名和 Antigravity 共用规则。 |
| [Antigravity](https://antigravity.google/docs/rules/) | `~/.gemini/config/GEMINI.md` | 优先复用已部署的全局偏好。与 Gemini CLI 同时部署时按下文去重。 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/memory/) | `~/.qwen/QWEN.md` | 如有自定义上下文文件名，先确认全局加载入口。 |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions) | `~/.copilot/copilot-instructions.md` | `COPILOT_HOME` 可指定目录。不要写入仓库的 `.github/`。 |
| [Kiro](https://kiro.dev/docs/steering/) | `~/.kiro/steering/development-preferences.md` | 本地全局 steering。新文件在区块前加 YAML 文件头，三行依次为 `---`、`inclusion: always`、`---`。已有条件触发规则时不要擅自改为常驻。 |
| [Cline](https://docs.cline.bot/features/cline-rules) | `~/.cline/rules/development-preferences.md` | 若已在系统文档目录的 `Cline/Rules/` 或 `~/Cline/Rules/` 部署同名文件，沿用原位置。Windows 注意重定向到 OneDrive 的文档目录。 |
| [Roo Code](https://docs.roocode.com/features/custom-instructions) | `~/.roo/rules/development-preferences.md` | 选通用规则目录，不限于某个模式。 |
| [Windsurf Cascade](https://docs.windsurf.com/zh/windsurf/cascade/memories) | `~/.codeium/windsurf/memories/global_rules.md` | 写入前计算合并后全文，含标记超过 6,000 字符时保留原文件并说明限制，不截断正文。 |
| Kilo Code | `~/.config/kilo/AGENTS.md` | 使用兼容 OpenCode 的 Kilo 版本。 |
| Amp | `~/.config/amp/AGENTS.md` | 用户级规则。 |
| Factory Droid | `~/.factory/AGENTS.md` | 用户级规则。 |
| DeepSeek Harness（dsh） | `~/.dsh/AGENTS.md` | `DSH_HOME` 可指定目录。 |

## 共享入口与回退

- **Gemini CLI 与 Antigravity** 都可加载 `~/.gemini/GEMINI.md`。两者一起部署时优先共用这一份。若 Antigravity 独立文件已包含偏好，避免再写入它会同时加载的另一份。若需迁移已有区块，先说明重复来源并确认取舍。仅部署 Antigravity 时选独立文件。仅写 Gemini CLI 默认文件时说明 Antigravity 也可能加载。
- **OpenCode** 未配置专用文件时可能回退到 `~/.claude/CLAUDE.md`。若回退生效且 Claude Code 也在部署范围，先处理 Claude Code，核对偏好后直接沿用。若仅指定 OpenCode 且回退文件含其他规则，先说明新建专用文件会屏蔽那些规则，确认保留方式后再操作。不要擅自修改 Claude Code 的文件。
- **Pi 与 OMP** 可能共享 `PI_CODING_AGENT_DIR`。分别核对实际目录，注意 OMP 也可能读取同目录的 `AGENTS.md`。不要把仅属于当前进程的目录覆盖套用到另一工具。

## 编辑器设置

能访问目标设置界面时，核对已有用户规则后合并同一份[偏好正文](development-preferences.md)，避免重复和覆盖其他规则。无法访问时，提供对应入口及可复制正文，多个工具只展示一次，标为待手动设置。不要直接修改编辑器内部数据库。

| 工具 | 用户级入口 |
| --- | --- |
| [Cursor](https://cursor.com/docs/rules) | Cursor Settings → Rules → User Rules，使用纯文本。不要写入项目的 `.cursor/rules/`。 |
| [Qoder IDE](https://docs.qoder.com/user-guide/rules) | Settings → Rules → Add → User Rule，选择 Always Apply。已有同名规则时编辑原规则。 |
| [TRAE IDE](https://docs.trae.ai/ide/rules) | 在当前版本的规则设置中查找用户规则。仅在明确显示为用户级时应用。 |
| [VS Code 中的 GitHub Copilot](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) | 先确认当前版本和会话类型是否加载 `~/.copilot/copilot-instructions.md`。支持时与 CLI 共用该文件，否则在 Chat 的指令配置中选择用户配置档，创建 `development-preferences.instructions.md`，用 YAML 文件头 `applyTo: "**"` 匹配所有文件。文件匹配规则可能不覆盖纯聊天。 |

# 安装 Ponytail

使用 [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) 官方发布。以下命令对照 [5.4.0 安装说明](https://github.com/DietrichGebert/ponytail/blob/c018488/INSTALL.md)。目标版本不同先查该版本的帮助和官方说明。安装不依赖本仓库的 `ref/`。

## 执行安装

在目标用户和配置档下调用宿主的插件管理工具或 CLI。先查已安装列表、启用状态和市场来源。已可用就跳过，同名但来源不同则停止该项并说明冲突。只执行缺少的步骤，用用户作用域，避免写入当前项目。安装后再次列出插件和可发现的技能。用户只要求应用偏好时不强制升级第三方插件。

| 宿主                  | 缺少官方市场时先运行                                     | 安装插件及随附技能                                                                                                                                                        |
| --------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex                 | `codex plugin marketplace add DietrichGebert/ponytail`   | `codex plugin add ponytail@ponytail`                                                                                                                                      |
| OMP                   | `omp plugin marketplace add DietrichGebert/ponytail`     | `omp plugin install --scope user ponytail@ponytail`                                                                                                                       |
| Claude Code           | `claude plugin marketplace add DietrichGebert/ponytail`  | `claude plugin install ponytail@ponytail --scope user`                                                                                                                    |
| GitHub Copilot CLI    | `copilot plugin marketplace add DietrichGebert/ponytail` | `copilot plugin install ponytail@ponytail`                                                                                                                                |
| Pi                    | 无                                                       | `pi install git:github.com/DietrichGebert/ponytail`                                                                                                                       |
| OpenCode 2            | 无                                                       | 先用 `opencode plugin add --help` 确定用户作用域，再以该作用域运行 `opencode plugin add @dietrichgebert/ponytail`。也可在用户 `opencode.json` 的 `plugins` 数组追加该包。 |
| OpenCode 1、Kilo Code | 无                                                       | 在用户 `opencode.json` 或 `kilo.jsonc` 的 `plugin` 数组追加 `@dietrichgebert/ponytail`，保留原有配置和注释。                                                              |
| Gemini CLI            | 无                                                       | `gemini extensions install https://github.com/DietrichGebert/ponytail`                                                                                                    |
| Qwen Code             | 无                                                       | `qwen extensions install DietrichGebert/ponytail:ponytail`                                                                                                                |
| Antigravity CLI       | 无                                                       | `agy plugin install https://github.com/DietrichGebert/ponytail`，仅适用于 CLI。                                                                                           |
| Qoder CLI             | 无                                                       | `qodercli plugins install <官方仓库本地路径>`，先取得完整官方发行内容。                                                                                                   |
| Cursor                | 无                                                       | 从持久保存的官方仓库目录运行 `node scripts/cursor-hooks.js install`。它会合并用户钩子，安装后须保留该目录。另核对技能安装情况。                                           |

Codex、Claude Code、Cursor 等使用 Node.js 钩子的宿主需在其运行环境中能找到 `node`。检查缺少的依赖并报告，不擅自安装系统运行时。Codex 需要用户在 `/hooks` 审核并信任 Ponytail 钩子。遇到宿主要求的信任、授权或交互确认，列出具体待办，不绕过检查，不把待授权报成已激活。OMP 新会话应能识别 `/ponytail status`，只有技能而没有扩展时不能算自动注入成功。

OMP 可用 `omp plugin marketplace list`、`omp plugin list` 和 `omp skill list --json` 核对安装前后状态。命令目录中 `ponytail` 应来源于扩展。Codex 用当前版本的插件列表和 `/hooks` 分别核对插件与钩子。

## 仅安装缺失的技能

上游 5.4.0 有 `ponytail`、`ponytail-review`、`ponytail-audit`、`ponytail-debt`、`ponytail-gain`、`ponytail-help` 和 `ponytail-task-to-pr`。按实际版本的 `skills/` 核对，识别插件命名空间和宿主等效命令。插件已提供的不要再装。安装过程不运行任何审查、提交或 PR 操作。

对支持技能但没有插件的宿主，或插件确实缺少某个入口时，调用宿主技能安装器，从官方仓库的 `skills/<名称>/` 安装缺失项。没有安装命令但支持文件发现时，将相应完整目录放入该工具的用户技能目录。沿用同一发行版本，保留许可证。没有技能机制的宿主只部署规则，并标明限制。网络或权限错误要单独报告，不用规则冒充安装成功。

## 默认档位

- 支持原生档位的插件按有效的 `PONYTAIL_DEFAULT_MODE`、用户 `config.json` 中的 `defaultMode`、内置 `full` 依次取值。允许 `lite`、`full`、`ultra`、`off`。`review` 不是默认档位。首次未指定时沿用已有选择或内置 `full`，无需创建空配置。
- 配置文件优先取 `$XDG_CONFIG_HOME/ponytail/config.json`。否则 Windows 使用 `%APPDATA%\ponytail\config.json`（缺少 APPDATA 时取用户目录下的 `AppData/Roaming`），其他系统用 `~/.config/ponytail/config.json`。
- 仅用户明确指定新的实现默认值时修改。优先调用可用的原生 `ponytail default <档位>` 操作，或合并上述 JSON 的 `defaultMode` 字段。保留其他字段，遇到无效 JSON 不覆盖。文件可能被多个宿主共享，若要求仅更改一个工具，先核对它能否独立覆盖。重新核对有效值，环境变量仍覆盖时明确告知。不要改当前会话标记或写入回复设置。
- 无原生档位持久化时，使用下方规则补充默认选择。Gemini CLI、Qwen Code 等扩展可能固定注入基础指令，无法保证 `off` 撤除这些指令。明确告知该差异。

## 无自动注入时的规则

按[用户规则入口](agent-targets.md)定位目标。保留原有内容和文件头，使用独立的 `<!-- ponytail:begin -->` 与 `<!-- ponytail:end -->` 标记。已有相同内容不重复添加，标记残缺或有自定义内容时保留原文并说明冲突。

仅对确实缺少自动注入的宿主，在全局偏好区块内额外写入 `Ponytail 规则默认档位` 及其值（保留已有选择，初始 `full`）。写明新会话首次处理代码任务时按此档位加载已安装的 `ponytail` 技能，显式切档持续到会话结束，`off` 时不加载。宿主只有文本规则时，从官方 `skills/ponytail/SKILL.md` 提取不含文件头的行为规则和档位说明，按默认档位有条件应用，保留来源与 MIT 许可。已经注入上游规则的扩展只需补充档位选择，不重复嵌入正文。无法取得上游内容时明确报告缺失，不自行仿写。
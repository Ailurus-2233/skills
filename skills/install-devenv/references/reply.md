# 安装 reply、engineering 和 working

三个独立插件共用 [Ailurus-2233/skills](https://github.com/Ailurus-2233/skills) 市场。每个宿主只添加一次市场。默认安装 reply、engineering 和 working，点名时只安装所选插件。单独安装插件内的 Markdown 技能不会启动钩子。

若本技能所在仓库同时具有对应市场清单和所选插件的 `plugins/<插件名>` 目录，本地开发时可将下列命令的 `Ailurus-2233/skills` 替换为该可信仓库的绝对路径。CC Switch 只复制技能目录时用远程市场。已有该来源就跳过添加，已有同名其他来源则说明冲突。不得把临时副本作为永久市场。

| 宿主  | 添加市场                                           | 安装                                                   | 验证                                                                                            |
| ----- | -------------------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Codex | `codex plugin marketplace add Ailurus-2233/skills` | `codex plugin add reply@ailurus-skills`                | 检查 Node.js 可用性，请用户在 `/hooks` 中审核信任新钩子。打开新线程发送 `$reply:reply status`。 |
| OMP   | `omp plugin marketplace add Ailurus-2233/skills`   | `omp plugin install --scope user reply@ailurus-skills` | `omp plugin list` 核对来源。新会话的 `/reply status` 应由扩展响应。                             |
| Codex | 复用同一市场 | `codex plugin add engineering@ailurus-skills` | 检查 Node.js 和 `/hooks` 信任状态，在新线程发送 `$engineering status`。 |
| OMP | 复用同一市场 | `omp plugin install --scope user engineering@ailurus-skills` | 用 `omp plugin list` 核对来源，在新会话发送 `/engineering status`。 |
| Codex | 复用同一市场 | `codex plugin add working@ailurus-skills` | 检查 Node.js 和 `/hooks` 信任状态，在新线程发送 `$working:working status`。 |
| OMP | 复用同一市场 | `omp plugin install --scope user working@ailurus-skills` | 用 `omp plugin list` 核对来源，在新会话发送 `/working status`。 |

其他宿主只在明确支持本插件接口时安装，无法使用钩子时报告不支持，继续独立安装 Ponytail。不要用静态规则替代插件。若市场尚未发布该插件，说明缺少的来源或提供的本地路径，保留已有环境。

## 共享工作档位

working 首次默认 `auto`，允许 `auto`、`lite`、`normal`、`deep`。仅在用户指定新会话默认值时通过 `working default <档位>` 设置。仅安装 working 时跳过其他插件配置及迁移。

## 工程默认值

engineering 1.0.0 首次默认 `normal`，专项默认 `auto`。保留已有默认值、会话档位和专项设置。只有用户指定时才通过 `$engineering default <mode>` 或 `/engineering default <mode>` 设置 `lite`、`normal`、`strict` 或 `off`。安装不创建规则文件。仅安装 engineering 时跳过下方回复配置和迁移。

## 回复默认值

首次默认 `normal`。允许 `brief`、`normal`、`detail`、`off`。仅在用户指定默认值或迁移旧偏好时设置。优先使用 `reply default <档位>` 的宿主入口。如无法在当前会话调用，可写入插件共用的 `ailurus-reply/default` 纯文本文件，仅含一行档位名。根目录依次取 `XDG_CONFIG_HOME`、Windows 的 `APPDATA`（缺省为 `~/AppData/Roaming`）或其他平台的 `~/.config`。保存后核对，遇到未知内容不覆盖。默认值由同一用户环境下的宿主共享，不改写当前会话。不要修改 Ponytail 的配置。

## 旧版迁移

只在存在旧部署时按[用户规则入口](agent-targets.md)核对 `apply-preferences:begin` 与 `apply-preferences:end` 之间的旧规则，以及原来的用户技能 `reply/SKILL.md`。插件未就绪时保留旧设置。新插件尚无默认值时可沿用唯一明确的旧回复默认档位。多个宿主偏好冲突时请用户选择共享默认值。

新插件就绪后，仅对已核实来源且无本地改动的旧部署移除重复的回复控制段和旧 reply 技能入口。保留其他用户规则及基础偏好。若旧区块缺损、来源不明、由多工具共享或有本地编辑，说明冲突并确认后再迁移。不要修改归档、本仓库源码或删除整个用户配置文件。

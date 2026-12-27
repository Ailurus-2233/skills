# Skills

个人开发技能库。

## 应用全局开发偏好

在 CC Switch 安装完整的 [apply-preferences](skills/apply-preferences/SKILL.md) 目录后，在能访问用户配置的 Agent 中说“应用全局开发偏好”。默认只处理 Codex 和 OMP，安装技能本身不会修改配置。

也可以说“只应用到 Claude Code 和 OpenCode”或“同步到所有已安装的 Agent”。[工具与配置入口](skills/apply-preferences/references/agent-targets.md)列出了支持直接合并的文件和需要通过编辑器设置的选项。

[偏好正文](skills/apply-preferences/references/development-preferences.md)默认使用 `full + normal`。技能只包含 Markdown 文件，由 AI 将正文合并到用户级配置，保留其他规则。新会话加载偏好。更新技能后再次应用，遇到无法确认来源的改动时会先询问。

## 历史技能

[历史技能](skills/archive/)保留原文和配套资源。入口文件已改名为 `SKILL.archived.md`，供查阅时使用，CC Switch 扫描仓库时会跳过这些入口。

## 参考库

本地副本存放在 `ref/`，不随仓库提交。

- [mattpocock/skills](https://github.com/mattpocock/skills)
- [backnotprop/pstack](https://github.com/backnotprop/pstack)
- [obra/superpowers](https://github.com/obra/superpowers)
- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)

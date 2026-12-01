# AGENTS.md

## Agent skills

### 工程原则

技能步骤引用工程原则或用户点名原则时，从[工程原则索引](skills/design/engineering-principles/SKILL.md)读取对应条目，把判断用于当前步骤。

### 历史资料与续办

历史需求、工单、验收记录和领域决策的根目录是 [工作资料](.adev/)，[工作索引](.adev/adr/0001-work-layout.md) 按主题链接到已有工作。独立技能优先读取用户指定的文件；按主题或编号续办时，先查索引，再在该根内搜索（含 Git 忽略的资料），沿记录中的相对链接定位依据。新任务按请求调用独立技能，需要保存文档时使用指定位置。

### 工单跟踪

本地 Markdown 工单位于 `.adev/<类型>/<yyyy-mm>/<描述>/issues/`；读写及更新 ADR 工作状态前见 `.adev/agents/issue-tracker.md`。

### 验证约定

修改 skill 或 PowerShell 模板、生成任务辅助脚本或日志前，读取 `.adev/agents/verification.md`；按产物存放约定执行，修改后走读并演练，报告证据和验证边界。

### 领域文档

single-context：`.adev/GLOSSARY.md` + `.adev/adr/`；探索前读取 `.adev/agents/domain.md`。

### 工单状态

直接在工单上填写项目既有状态。状态流转见 `.adev/agents/issue-tracker.md`，标签名称见 `.adev/agents/triage-labels.md`。

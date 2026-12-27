---
name: engineering-principles
description: 按工程决策查用 pstack 的 24 条原则。适用于用户点名原则，或设计、实现、诊断、评审等技能引用原则来决定下一步时。
---

# 工程原则

从当前要做的决定或用户给出的原则名选取下表条目，读取对应正文，再回到原任务。用户给出的 `principle-` 前缀可以省略。只有原则实际改变了选择，才在原有交付格式中解释选择和依据。任务的授权、兼容承诺和验收标准仍由用户及目标项目确定。

| 遇到的决定 | 原则 | 名称 |
| --- | --- | --- |
| 局部修改开始引入通用层 | [最小有效改动](references/laziness-protocol.md) | `laziness-protocol` |
| 核心状态、访问模式或所有者还不明确 | [先定数据形状](references/foundational-thinking.md) | `foundational-thinking` |
| 同一新需求在多处催生补丁 | [从新约束重新审视设计](references/redesign-from-first-principles.md) | `redesign-from-first-principles` |
| 多个修复基于同一假设且在同一检查失败 | [检验共同前提](references/attack-the-premise.md) | `attack-the-premise` |
| 新增或迁移前已有废弃路径 | [先删再加](references/subtract-before-you-add.md) | `subtract-before-you-add` |
| 理解一个行为要跨越多层或记住隐式状态 | [减少阅读负担](references/minimize-reader-load.md) | `minimize-reader-load` |
| 已约定目标结构和分阶段验证点 | [按目标安排迁移](references/outcome-oriented-execution.md) | `outcome-oriented-execution` |
| 功能范围与真实操作体验发生取舍 | [优先用户操作体验](references/experience-first.md) | `experience-first` |
| 缺少先例且单靠讨论无法决定 | [比较可运行的候选](references/exhaust-the-design-space.md) | `exhaust-the-design-space` |
| 批量修改或关键检查靠手工难以复核 | [制作可复跑的工具](references/build-the-lever.md) | `build-the-lever` |
| 相同状态判断散落在多个调用方 | [用结构表达领域](references/model-the-domain.md) | `model-the-domain` |
| 外部输入进入业务模型 | [在边界校验](references/boundary-discipline.md) | `boundary-discipline` |
| 签名允许参数混用或非法组合 | [用类型表达约束](references/type-system-discipline.md) | `type-system-discipline` |
| 命令可能重试或中断后恢复 | [使操作幂等](references/make-operations-idempotent.md) | `make-operations-idempotent` |
| 替换可协调迁移的内部接口 | [迁完调用方再删旧接口](references/migrate-callers-then-delete-legacy-apis.md) | `migrate-callers-then-delete-legacy-apis` |
| 多个执行者可能写同一目标 | [隔离并发写入](references/separate-before-serializing-shared-state.md) | `separate-before-serializing-shared-state` |
| 准备判断实现或验收结果 | [从真实产物取证](references/prove-it-works.md) | `prove-it-works` |
| 同一症状可能由多个环节造成 | [定位最先出错的位置](references/fix-root-causes.md) | `fix-root-causes` |
| 多步改动有可独立观察的阶段 | [按可验证单元推进](references/sequence-verifiable-units.md) | `sequence-verifiable-units` |
| 评估回归测试是否有判别力 | [测试可观察行为](references/test-behavior-not-implementation.md) | `test-behavior-not-implementation` |
| 准备报告性能差异或据此选型 | [解释测量值](references/explain-the-number.md) | `explain-the-number` |
| 大批日志或并行调查挤占主线 | [控制调查上下文](references/guard-the-context-window.md) | `guard-the-context-window` |
| 局部受阻但仍有已获授权的可逆步骤 | [推进可逆工作](references/never-block-on-the-human.md) | `never-block-on-the-human` |
| 同类错误反复发生且可机械识别 | [把反复纠正固化为约束](references/encode-lessons-in-structure.md) | `encode-lessons-in-structure` |

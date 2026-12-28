# Avalonia

涉及 Avalonia 控件、样式或跨平台交互时，按项目使用的版本与目标平台选择检查项。

- 使用编译绑定时让 `x:DataType` 匹配实际绑定源，尤其检查 `DataTemplate` 内的项类型和指向父级的绑定。运行时仍需提供正确的 `DataContext`。
- 自定义控件需要样式设置值时考虑 `StyledProperty`。已有字段存储且无需样式赋值时可用 `DirectProperty`，通过 `SetAndRaise` 通知变化。
- 在 `Dispatcher.UIThread` 上更新控件。需要等待更新完成时使用 `InvokeAsync`。视图离开可视树后，阻止过期回调更新已切换的内容。
- 与可视树绑定的订阅在附加和分离时成对管理，考虑控件重新附加。按目标平台核对缩放、字体回退、焦点顺序与快捷键。

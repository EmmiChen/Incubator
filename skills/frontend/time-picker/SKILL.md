# Time Picker - 时间选择器

## 用途说明

Time Picker（时间选择器）用于选择时间的 UI 组件，支持 12/24 小时制、时间范围、分钟间隔等配置。

## 核心能力

- **时间选择**：小时、分钟、秒选择
- **12/24 小时制**：支持 AM/PM 显示
- **时间范围**：可选开始时间和结束时间
- **分钟间隔**：可配置 1/5/10/15/30 分钟间隔
- **键盘输入**：支持直接输入时间值

## 使用方式

```
请使用 time-picker 创建时间选择器
格式：[HH:mm/HH:mm:ss]
间隔：[1/5/10/15/30]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| format | string | 否 | HH:mm | 显示格式 |
| use12Hours | boolean | 否 | false | 是否使用 12 小时制 |
| minuteStep | number | 否 | 1 | 分钟间隔 |
| disabledHours | function | 否 | - | 禁用小时函数 |

## 使用示例

```jsx
import { TimePicker } from 'time-picker';

<TimePicker
  format="HH:mm:ss"
  minuteStep={5}
  use12Hours={false}
  placeholder="选择时间"
  onChange={(time) => handleChange(time)}
/>
```

## 最佳实践

1. **合理默认值**：考虑用户常用时间
2. **快捷选项**：提供常用时间快捷选择
3. **验证输入**：确保输入的时间有效
4. **移动端优化**：大触摸目标
5. **无障碍**：正确的 ARIA 标签

# Date Picker - 日期选择器

## 用途说明

Date Picker（日期选择器）用于选择日期的 UI 组件，支持单个日期、日期范围、日历视图等功能，适用于表单输入、预约选择等场景。

## 核心能力

- **日期选择**：单个日期选择
- **日期范围**：范围选择（开始-结束）
- **日历视图**：月视图、年视图、十年视图
- **快捷操作**：今天、昨天、本周、本月等
- **禁用控制**：可禁用特定日期或日期范围

## 使用方式

```
请使用 date-picker 创建日期选择器
类型：[date/range/month]
显示格式：[YYYY-MM-DD]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | date | 选择类型 |
| format | string | 否 | YYYY-MM-DD | 显示格式 |
| disabledDate | function | 否 | - | 禁用日期函数 |
| showTime | boolean | 否 | false | 是否显示时间 |

## 使用示例

```jsx
import { DatePicker } from 'date-picker';

<DatePicker
  type="range"
  format="YYYY-MM-DD"
  placeholder={['开始日期', '结束日期']}
  disabledDate={(current) => current && current < moment().startOf('day')}
  onChange={(dates) => handleChange(dates)}
/>
```

## 最佳实践

1. **合理默认值**：给出合理的默认选项
2. **键盘导航**：支持键盘操作日期
3. **移动端适配**：触摸友好的日历视图
4. **时区处理**：UTC/本地时区正确处理
5. **无障碍**：ARIA 属性支持

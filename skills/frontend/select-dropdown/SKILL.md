# Select Dropdown - 下拉选择组件

## 用途说明

Select Dropdown（下拉选择组件）用于创建下拉选择框，支持单选、多选、搜索过滤、分组等高级功能。

## 核心能力

- **单选/多选**：支持单选和多选模式
- **搜索过滤**：支持输入搜索过滤选项
- **选项分组**：支持选项分组显示
- **远程数据**：支持异步加载选项
- **自定义渲染**：支持自定义选项渲染

## 使用方式

```
请使用 select-dropdown 创建下拉选择框
类型：[single/multiple/tags]
搜索：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | single | 选择类型 |
| options | array | 是 | - | 选项列表 |
| searchable | boolean | 否 | false | 是否可搜索 |
| placeholder | string | 否 | 请选择 | 占位文本 |

## 使用示例

```jsx
import { Select } from 'select-dropdown';

<Select
  type="multiple"
  options={[
    { label: '选项1', value: '1' },
    { label: '选项2', value: '2', disabled: true },
    { label: '分组1', options: [...] }
  ]}
  searchable
  placeholder="请选择"
  onChange={handleChange}
/>
```

## 最佳实践

1. **选项数量控制**：选项过多时使用搜索
2. **分组展示**：选项分类时使用分组
3. **键盘支持**：方向键导航、Enter 选择
4. **空状态**：无选项时显示提示
5. **加载状态**：远程数据时显示加载中

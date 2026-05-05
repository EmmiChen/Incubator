# JSON Viewer - JSON 数据查看器

## 用途说明

JSON Viewer（JSON 数据查看器）用于美化展示 JSON 数据，支持树形视图、原始视图、路径导航等功能。

## 核心能力

- **树形视图**：可折叠的层级展示
- **原始视图**：格式化后的原始 JSON
- **路径复制**：点击复制 JSONPath
- **搜索定位**：搜索并高亮匹配内容
- **类型标注**：区分 string/number/boolean 等类型

## 使用方式

```
请使用 json-viewer 创建 JSON 查看器
显示模式：[tree/table/raw]
主题：[light/dark]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| data | object/string | 是 | - | JSON 数据 |
| mode | string | 否 | tree | 显示模式 |
| theme | string | 否 | light | 主题 |
| searchable | boolean | 否 | true | 是否可搜索 |

## 使用示例

```jsx
import { JsonViewer } from 'json-viewer';

<JsonViewer
  data={apiResponse}
  mode="tree"
  theme="dark"
  expandable={true}
  maxHeight={400}
/>
```

## 最佳实践

1. **大文件处理**：大 JSON 分页或懒加载
2. **类型颜色**：不同类型用不同颜色
3. **可复制**：支持复制键值和路径
4. **错误处理**：无效 JSON 友好提示
5. **性能优化**：虚拟列表处理大数组

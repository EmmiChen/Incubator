# Rich Text Editor - 富文本编辑器

## 用途说明

Rich Text Editor（富文本编辑器）用于创建支持富文本编辑的组件，支持加粗、斜体、标题、列表、代码块等多种格式。

## 核心能力

- **富文本格式**：加粗、斜体、下划线、删除线
- **标题级别**：H1-H6 标题支持
- **列表支持**：有序、无序、任务列表
- **代码块**：行内代码、代码块、语法高亮
- **链接图片**：插入链接和图片

## 使用方式

```
请使用 rich-text-editor 创建富文本编辑器
工具栏：[basic/full/minimal]
占位符：[提示文字]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| toolbar | string | 否 | basic | 工具栏配置 |
| placeholder | string | 否 | 请输入... | 占位文本 |
| value | string | 否 | '' | 编辑内容 |
| onChange | function | 否 | - | 内容变化回调 |

## 使用示例

```jsx
import { RichTextEditor } from 'rich-text-editor';

<RichTextEditor
  toolbar="full"
  placeholder="开始编写..."
  value={content}
  onChange={(html) => setContent(html)}
  onImageUpload={handleImageUpload}
/>
```

## 最佳实践

1. **XSS 防护**：输出时进行 HTML 转义
2. **粘贴处理**：过滤粘贴的格式
3. **自动保存**：定期保存内容
4. **移动端适配**：触摸操作支持
5. **Markdown 支持**：可选支持 Markdown

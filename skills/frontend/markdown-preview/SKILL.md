# Markdown Preview - Markdown 预览组件

## 用途说明

Markdown Preview（Markdown 预览组件）用于实时预览 Markdown 渲染效果，支持 GFM 语法、数学公式、流程图等高级特性。

## 核心能力

- **GFM 支持**：表格、任务列表、删除线
- **代码高亮**：多语言代码语法高亮
- **数学公式**：LaTeX 数学公式渲染
- **流程图**：Mermaid 流程图支持
- **目录导航**：自动生成标题目录

## 使用方式

```
请使用 markdown-preview 创建 Markdown 预览
主题：[light/dark]
功能：[gfm/math/flowchart]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| source | string | 是 | - | Markdown 源码 |
| theme | string | 否 | light | 主题 |
| gfm | boolean | 否 | true | GitHub 风格 Markdown |
| math | boolean | 否 | false | 数学公式支持 |

## 使用示例

```jsx
import { MarkdownPreview } from 'markdown-preview';

<MarkdownPreview
  source={markdownContent}
  theme="dark"
  gfm
  math
  showLineNumbers
/>
```

## 最佳实践

1. **主题切换**：支持亮色/暗色主题
2. **同步滚动**：编辑器和预览同步滚动
3. **代码复制**：代码块提供复制按钮
4. **链接处理**：外部链接新窗口打开
5. **图片懒加载**：大图片懒加载显示

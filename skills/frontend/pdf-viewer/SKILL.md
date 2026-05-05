# PDF Viewer - PDF 查看器

## 用途说明

PDF Viewer（PDF 查看器）用于在网页中展示 PDF 文档，支持翻页、缩放、搜索、全文下载等功能。

## 核心能力

- **分页浏览**：支持上一页/下一页跳转
- **缩放控制**：支持放大/缩小/自适应
- **全文搜索**：在 PDF 中搜索文本
- **页面跳转**：跳转到指定页面
- **下载打印**：支持下载和打印 PDF

## 使用方式

```
请使用 pdf-viewer 创建 PDF 查看器
初始页：[页码]
缩放：[auto/fit/percentage]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| url | string | 是 | - | PDF 文件地址 |
| page | number | 否 | 1 | 初始页码 |
| scale | number/string | 否 | auto | 缩放比例 |
| showToolbar | boolean | 否 | true | 显示工具栏 |

## 使用示例

```jsx
import { PDFViewer } from 'pdf-viewer';

<PDFViewer
  url="/path/to/document.pdf"
  page={1}
  scale="auto"
  showToolbar={true}
  onPageChange={(page) => setCurrentPage(page)}
/>
```

## 最佳实践

1. **懒加载**：分页懒加载提升性能
2. **加载指示**：显示加载进度
3. **错误处理**：PDF 加载失败提示
4. **触摸支持**：移动端手势缩放
5. **离线缓存**：已阅页面本地缓存

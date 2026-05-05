# File Uploader - 文件上传组件

## 用途说明

File Uploader（文件上传组件）用于处理文件上传，支持拖拽上传、多文件上传、进度显示、预览等功能。

## 核心能力

- **拖拽上传**：支持拖拽文件到上传区域
- **多文件上传**：支持同时上传多个文件
- **上传进度**：实时显示上传进度
- **文件预览**：支持图片/视频预览
- **格式验证**：支持文件类型和大小验证

## 使用方式

```
请使用 file-uploader 创建文件上传组件
类型：[single/multiple/directory]
最大大小：[MB]
允许格式：[jpg,png,pdf]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | single | 上传类型 |
| accept | string | 否 | * | 接受的文件类型 |
| maxSize | number | 否 | 10 | 最大文件大小（MB） |
| multiple | boolean | 否 | false | 是否多选 |

## 使用示例

```jsx
import { FileUploader } from 'file-uploader';

<FileUploader
  type="multiple"
  accept="image/*,.pdf,.doc"
  maxSize={5}
  onProgress={(percent) => setProgress(percent)}
  onSuccess={(res) => handleSuccess(res)}
  onError={(err) => handleError(err)}
/>
```

## 最佳实践

1. **分片上传**：大文件分片上传支持
2. **断点续传**：上传中断可续传
3. **并发控制**：限制同时上传数量
4. **预览功能**：图片上传前预览
5. **安全验证**：前端和后端双重验证

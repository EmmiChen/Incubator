# Image Cropper - 图片裁剪组件

## 用途说明

Image Cropper（图片裁剪组件）用于实现图片的裁剪功能，支持自由裁剪、比例裁剪、旋转、缩放等操作，适用于头像上传、证件照处理等场景。

## 核心能力

- **自由裁剪**：用户自定义裁剪区域
- **比例裁剪**：预设 1:1、4:3、16:9 等比例
- **图片旋转**：90度旋转、任意角度调整
- **缩放预览**：支持图片缩放查看
- **输出格式**：支持多种输出格式和质量设置

## 使用方式

```
请使用 image-cropper 创建图片裁剪功能
裁剪比例：[比例]
输出格式：[PNG/JPEG/WebP]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| aspectRatio | number | 否 | null | 裁剪比例（如 1/1） |
| format | string | 否 | png | 输出格式 |
| quality | number | 否 | 0.9 | 输出质量 0-1 |
| maxWidth | number | 否 | 2000 | 最大输出宽度 |

## 使用示例

```jsx
import { ImageCropper } from 'image-cropper';

<ImageCropper
  src="/path/to/image.jpg"
  aspectRatio={1}
  format="jpeg"
  quality={0.9}
  onCrop={handleCrop}
  onError={handleError}
/>
```

## 最佳实践

1. **限制文件大小**：前端验证文件大小
2. **压缩优化**：输出前适当压缩
3. **预览效果**：实时预览裁剪结果
4. **移动端优化**：支持触摸操作
5. **EXIF 处理**：正确处理图片方向

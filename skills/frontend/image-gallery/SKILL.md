# Image Gallery - 图片画廊组件

## 用途说明

Image Gallery（图片画廊组件）用于展示图片集合，支持网格布局、轮播展示、灯箱放大等功能，适用于产品展示、相册等场景。

## 核心能力

- **网格布局**：响应式网格展示图片
- **轮播展示**：自动/手动轮播图片
- **灯箱放大**：点击放大查看原图
- **图片懒加载**：优化长列表性能
- **手势支持**：移动端滑动切换

## 使用方式

```
请使用 image-gallery 创建图片画廊
布局：[grid/masonry/carousel]
灯箱：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| images | array | 是 | - | 图片数组 |
| layout | string | 否 | grid | 布局方式 |
| columns | number | 否 | 4 | 列数 |
| gap | number | 否 | 8 | 间距（px） |

## 使用示例

```jsx
import { ImageGallery } from 'image-gallery';

<ImageGallery
  images={[
    { src: '/img1.jpg', alt: '图片1' },
    { src: '/img2.jpg', alt: '图片2' }
  ]}
  layout="masonry"
  columns={3}
  onImageClick={(index) => openLightbox(index)}
/>
```

## 最佳实践

1. **缩略图优化**：生成合适大小的缩略图
2. **懒加载**：只加载可视区域的图片
3. **加载占位**：图片加载中显示占位图
4. **移动端优化**：触摸滑动切换
5. **键盘支持**：支持键盘导航

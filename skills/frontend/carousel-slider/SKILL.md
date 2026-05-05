# Carousel Slider - 轮播图组件

## 用途说明

Carousel Slider（轮播图组件）用于创建图片或内容的轮播展示，支持自动播放、手动切换、指示器等功能。

## 核心能力

- **自动播放**：支持自动轮播
- **手动切换**：支持点击/滑动切换
- **指示器**：底部圆点指示器
- **方向控制**：支持左右箭头控制
- **无缝滚动**：循环无缝轮播

## 使用方式

```
请使用 carousel-slider 创建轮播组件
自动播放：[true/false]
切换动画：[slide/fade]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| autoPlay | boolean | 否 | true | 自动播放 |
| interval | number | 否 | 3000 | 间隔时间（ms） |
| effect | string | 否 | slide | 切换效果 |
| dots | boolean | 否 | true | 显示指示器 |

## 使用示例

```jsx
import { Carousel } from 'carousel-slider';

<Carousel
  autoPlay
  interval={3000}
  effect="fade"
  arrows
  dots
>
  <img src="/banner1.jpg" />
  <img src="/banner2.jpg" />
  <img src="/banner3.jpg" />
</Carousel>
```

## 最佳实践

1. **首屏优化**：首张图片直接展示
2. **预加载**：预加载下一张图片
3. **触摸支持**：移动端手势滑动
4. **无障碍**：提供暂停/播放控制
5. **懒加载**：非当前页图片懒加载

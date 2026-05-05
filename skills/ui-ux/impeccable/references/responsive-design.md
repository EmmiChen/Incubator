# Responsive Design 响应式设计

## 移动优先
以移动端基础样式为起点，使用 `min-width` 媒体查询逐步叠加。

## 断点：内容驱动
从窄屏开始，拉伸直到设计"断裂"，在那里添加断点。通常三个断点就够了。

## 检测输入方式
```css
@media (pointer: fine) { .button { padding: 8px 16px; } }
@media (pointer: coarse) { .button { padding: 12px 20px; } }
@media (hover: hover) { .card:hover { transform: translateY(-2px); } }
```
**不要依赖悬停实现功能，触摸用户无法悬停。**

## 安全区域
```css
body {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}
```

## 响应式图片
```html
<img src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1200.jpg 1200w"
  sizes="(max-width: 768px) 100vw, 50vw" alt="Hero">
```

## 布局适配
| 场景 | 策略 |
|------|------|
| 导航 | 移动端汉堡菜单 → 平板紧凑导航 → 桌面完整导航 |
| 表格 | 移动端转为卡片 |
| 渐进展示 | 使用 `<details>/<summary>` 折叠 |

## 测试
DevTools 会遗漏：真实触摸交互、CPU/内存限制、网络延迟、字体渲染。至少测试一台真机 iPhone 和一台真机 Android。

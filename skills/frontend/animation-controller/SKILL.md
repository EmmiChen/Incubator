# Animation Controller - 动画控制器

## 用途说明

Animation Controller（动画控制器）用于创建和管理 CSS/JS 动画，支持过渡动画、关键帧动画、FLIP 动画等多种动画模式，提供流畅的用户体验。

## 核心能力

- **CSS 过渡动画**：支持 transform、opacity、color 等属性的平滑过渡
- **关键帧动画**：支持 @keyframes 定义复杂动画序列
- **FLIP 动画**：用于列表重排的高性能动画
- **手势驱动动画**：支持拖拽、滑动等手势触发动画
- **动画序列编排**：支持动画的组合、延迟、循环

## 使用方式

```
请使用 animation-controller 创建 [动画类型] 动画
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 是 | - | 动画类型：transition/keyframe/flip/gesture |
| element | string | 是 | - | 目标元素选择器 |
| duration | number | 否 | 300 | 动画时长（ms） |
| easing | string | 否 | ease | 缓动函数 |
| trigger | string | 否 | auto | 触发方式：auto/hover/click/scroll |

## 使用示例

### CSS 过渡动画
```css
.element {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.element:hover {
  transform: scale(1.1);
  opacity: 0.8;
}
```

### JavaScript 控制
```javascript
import { animate } from 'animation-controller';

animate('.card', {
  type: 'flip',
  duration: 300,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  onComplete: () => console.log('Animation done')
});
```

### 关键帧动画
```css
@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
```

## 最佳实践

1. **性能优先**：优先使用 transform 和 opacity，避免重排
2. **使用 GPU 加速**：通过 will-change 启用 GPU 加速
3. **合理时长**：微交互 100-300ms，页面过渡 200-500ms
4. **保持流畅**：确保 60fps，避免掉帧
5. **可中断**：支持用户快速操作时中断动画

## 动画缓动函数

| 缓动 | 效果 | 适用场景 |
|------|------|---------|
| ease | 默认缓动 | 一般过渡 |
| ease-in | 减速 | 元素进入 |
| ease-out | 加速 | 元素退出 |
| ease-in-out | 先减后加 | 元素位移 |
| cubic-bezier | 自定义 | 特殊效果 |

## 相关技能

- lazy-loading-helper：懒加载配合动画
- performance-analyzer：动画性能分析

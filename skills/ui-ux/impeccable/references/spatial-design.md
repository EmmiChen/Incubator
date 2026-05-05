# Spatial Design 空间设计

## 间距系统
- 使用 4pt 基础单位：4, 8, 12, 16, 24, 32, 48, 64, 96px
- 语义化命名 Token：`--space-sm`、`--space-lg`，而非 `--spacing-8`
- 兄弟元素间距使用 `gap` 代替 `margin`

## 网格系统
```css
repeat(auto-fit, minmax(280px, 1fr))
```
- 无需断点的响应式网格

## 视觉层次（眯眼测试）
模糊眼睛后能否识别：最重要的元素？第二重要的？清晰的分组？

### 多维度建立层次
| 工具 | 强层次 | 弱层次 |
|------|--------|--------|
| 大小 | 3:1 比例 | <2:1 比例 |
| 字重 | 粗体 vs 常规 | 中等 vs 常规 |
| 颜色 | 高对比度 | 相似色调 |
| 位置 | 左上（主要） | 右下 |
| 空间 | 白空间环绕 | 拥挤 |

## 卡片不是必需的
- 间距和对齐本身就能创建视觉分组
- 仅在内容真正独立且可操作时使用卡片
- **永远不要在卡片内嵌套卡片**

## 容器查询
```css
.card-container { container-type: inline-size; }
@container (min-width: 400px) {
  .card { grid-template-columns: 120px 1fr; }
}
```

## 光学调整
- 文本对齐需负边距（-0.05em）光学对齐
- 图标居中需朝方向偏移
- 触摸目标 vs 视觉大小：按钮看起来 24px 但触摸目标需 ≥44px

## z-index 语义化刻度
dropdown → sticky → modal-backdrop → modal → toast → tooltip

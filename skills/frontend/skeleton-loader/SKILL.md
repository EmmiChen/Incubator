# Skeleton Loader - 骨架屏组件

## 用途说明

Skeleton Loader（骨架屏组件）用于在内容加载时显示占位骨架，提供更好的加载体验，避免出现布局跳动。

## 核心能力

- **骨架动画**：闪烁加载动画
- **组件骨架**：图片、文本、按钮骨架
- **段落骨架**：多行文本骨架
- **自定义骨架**：根据内容自定义形状
- **主题适配**：支持亮色/暗色主题

## 使用方式

```
请使用 skeleton-loader 创建骨架屏
动画：[pulse/wave/none]
主题：[light/dark]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| variant | string | 否 | text | 骨架类型 |
| animation | string | 否 | pulse | 动画效果 |
| width | number/string | 否 | 100% | 宽度 |
| height | number/string | 否 | 16 | 高度 |

## 使用示例

```jsx
import { Skeleton } from 'skeleton-loader';

// 段落骨架
<Skeleton paragraph={{ rows: 4 }} active />

// 图片骨架
<Skeleton avatar title paragraph={{ rows: 2 }} />

// 自定义
<Skeleton width={200} height={100} rounded />
```

## 最佳实践

1. **与内容匹配**：骨架形状尽量接近真实内容
2. **动画适当**：动画不要太刺眼
3. **快速响应**：骨架立即显示
4. **主题适配**：暗色主题使用浅色骨架
5. **减少布局跳动**：骨架尺寸与真实内容一致

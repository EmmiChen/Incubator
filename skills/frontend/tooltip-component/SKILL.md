# Tooltip Component - 工具提示组件

## 用途说明

Tooltip Component（工具提示组件）用于在鼠标悬停或聚焦时显示简短提示信息，适用于图标说明、缩写解释等场景。

## 核心能力

- **多方向**：上/下/左/右四个方向
- **自动调整**：智能调整位置避免溢出
- **延迟显示**：鼠标移入后延迟出现
- **主题切换**：支持亮色/暗色主题
- **富文本支持**：支持 HTML 内容

## 使用方式

```
请使用 tooltip-component 创建工具提示
位置：[top/bottom/left/right]
延迟：[ms]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| position | string | 否 | top | 提示位置 |
| content | string | 是 | - | 提示内容 |
| delay | number | 否 | 200 | 延迟时间（ms） |
| theme | string | 否 | dark | 主题 |

## 使用示例

```jsx
import { Tooltip } from 'tooltip-component';

<Tooltip position="top" content="保存当前修改">
  <Button>保存</Button>
</Tooltip>

<Tooltip content={<span>自定义<strong>HTML</strong>内容</span>}>
  <Icon type="info" />
</Tooltip>
```

## 最佳实践

1. **简洁精炼**：提示信息要简短
2. **适当延迟**：避免鼠标经过就出现
3. **键盘支持**：可聚焦触发显示
4. **无障碍**：使用 aria-describedby
5. **位置自适应**：自动调整避免溢出

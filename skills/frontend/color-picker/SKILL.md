# Color Picker - 颜色选择器

## 用途说明

Color Picker（颜色选择器）用于选择颜色的 UI 组件，支持色相选择、透明度调节、预设颜色、最近使用颜色等功能。

## 核心能力

- **色相选择**：HSL/HSV 色相环选择
- **透明度调节**：支持 Alpha 通道调节
- **预设颜色**：常用颜色预设面板
- **颜色格式**：HEX、RGB、HSL、HSV 格式输出
- **历史记录**：记录最近使用的颜色

## 使用方式

```
请使用 color-picker 创建颜色选择器
显示模式：[popover/dialog/fullscreen]
颜色格式：[hex/rgb/hsl]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| value | string | 否 | #000000 | 默认颜色值 |
| format | string | 否 | hex | 输出格式 |
| showAlpha | boolean | 否 | false | 是否显示透明度 |
| presets | array | 否 | [] | 预设颜色数组 |

## 使用示例

```jsx
import { ColorPicker } from 'color-picker';

<ColorPicker
  value="#1890ff"
  format="hex"
  showAlpha={true}
  presets={['#1890ff', '#52c41a', '#ff4d4f']}
  onChange={(color) => setColor(color)}
/>
```

## 最佳实践

1. **预设常用颜色**：提高选择效率
2. **支持键盘输入**：可直接输入颜色值
3. **实时预览**：显示选中颜色的预览
4. **无障碍**：支持屏幕阅读器
5. **触摸优化**：移动端触摸操作

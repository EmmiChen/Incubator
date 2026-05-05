# Accordion Component - 手风琴组件

## 用途说明

Accordion Component（手风琴组件）用于创建可折叠面板，支持单个展开或多个同时展开，适用于 FAQ、设置分组等场景。

## 核心能力

- **折叠展开**：支持面板折叠和展开
- **互斥/多开**：支持单选或多选展开模式
- **动画效果**：平滑的折叠动画
- **手风琴模式**：一次只展开一个
- **默认展开**：支持设置默认展开项

## 使用方式

```
请使用 accordion-component 创建手风琴
模式：[single/multiple]
动画：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| mode | string | 否 | single | 展开模式 |
| animated | boolean | 否 | true | 展开动画 |
| defaultActiveKey | array | 否 | [] | 默认展开的项 |
| allowEmpty | boolean | 否 | false | 允许全部折叠 |

## 使用示例

```jsx
import { Accordion } from 'accordion-component';

<Accordion
  mode="multiple"
  animated
  defaultActiveKey={['1']}
>
  <Panel key="1" header="面板1">内容1</Panel>
  <Panel key="2" header="面板2">内容2</Panel>
</Accordion>
```

## 最佳实践

1. **语义化**：使用正确的 ARIA 属性
2. **键盘支持**：支持空格/Enter 展开
3. **动画流畅**：确保动画性能
4. **内容懒加载**：折叠时延迟加载内容
5. **保持滚动位置**：展开/折叠时保持滚动

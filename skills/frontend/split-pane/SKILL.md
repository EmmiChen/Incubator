# Split Pane - 分屏组件

## 用途说明

Split Pane（分屏组件）用于创建可拖拽调整大小的分栏布局，支持水平分栏、垂直分栏、嵌套分栏等功能。

## 核心能力

- **水平分栏**：左右分栏布局
- **垂直分栏**：上下分栏布局
- **可拖拽**：拖拽调整分栏大小
- **可折叠**：可折叠某个分栏
- **嵌套布局**：支持多层嵌套

## 使用方式

```
请使用 split-pane 创建分屏布局
方向：[horizontal/vertical]
可折叠：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| direction | string | 否 | horizontal | 分割方向 |
| sizes | array | 否 | [] | 各栏初始大小 |
| minSize | number | 否 | 100 | 最小尺寸（px） |
| collapsible | boolean | 否 | false | 可折叠 |

## 使用示例

```jsx
import { SplitPane } from 'split-pane';

<SplitPane
  direction="horizontal"
  sizes={[200, 'auto', 300]}
  minSize={150}
  collapsible
>
  <div>左侧面板</div>
  <div>中间面板</div>
  <div>右侧面板</div>
</SplitPane>
```

## 最佳实践

1. **响应式**：小屏幕下自动调整
2. **保存状态**：记住用户调整的大小
3. **触摸支持**：移动端触摸拖拽
4. **限制范围**：设置最小/最大尺寸
5. **视觉反馈**：拖拽时显示尺寸提示

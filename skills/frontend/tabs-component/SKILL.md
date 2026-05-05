# Tabs Component - 标签页组件

## 用途说明

Tabs Component（标签页组件）用于创建标签页切换视图，通过标签切换展示不同内容区域，适用于表单分步、设置页面等场景。

## 核心能力

- **标签切换**：点击标签切换内容
- **手势滑动**：移动端可滑动切换
- **懒加载**：标签内容按需加载
- **可关闭标签**：支持关闭标签页
- **动态添加**：支持动态添加标签

## 使用方式

```
请使用 tabs-component 创建标签页
位置：[top/bottom/left/right]
动画：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| position | string | 否 | top | 标签位置 |
| animated | boolean | 否 | true | 切换动画 |
| lazyRender | boolean | 否 | true | 懒加载内容 |
| type | string | 否 | line | 标签样式 |

## 使用示例

```jsx
import { Tabs } from 'tabs-component';

<Tabs
  position="top"
  animated
  type="line"
  activeKey={activeTab}
  onChange={(key) => setActiveTab(key)}
>
  <TabPane key="1" tab="标签1">内容1</TabPane>
  <TabPane key="2" tab="标签2">内容2</TabPane>
</Tabs>
```

## 最佳实践

1. **保持状态**：切换时保持各标签状态
2. **内容预加载**：预加载相邻标签
3. **键盘支持**：支持 Tab 键导航
4. **无障碍**：ARIA tablist 角色
5. **溢出处理**：标签过多时滚动或下拉

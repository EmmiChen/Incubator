# Context Menu - 右键菜单组件

## 用途说明

Context Menu（右键菜单组件）用于创建自定义右键菜单，支持多级菜单、图标、分隔线、分组等功能。

## 核心能力

- **右键触发**：鼠标右键呼出菜单
- **多级菜单**：支持子菜单嵌套
- **图标支持**：每个菜单项可带图标
- **分隔分组**：菜单项分组和分隔线
- **键盘支持**：支持键盘操作菜单

## 使用方式

```
请使用 context-menu 创建右键菜单
触发方式：[rightClick/hover]
动画：[fade/slide]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| trigger | string | 否 | contextMenu | 触发方式 |
| items | array | 是 | - | 菜单项数组 |
| onClick | function | 否 | - | 点击回调 |
| theme | string | 否 | dark | 主题 |

## 使用示例

```jsx
import { ContextMenu } from 'context-menu';

<ContextMenu
  trigger="contextMenu"
  items={[
    { key: 'copy', label: '复制', icon: 'copy' },
    { key: 'paste', label: '粘贴', icon: 'paste' },
    { type: 'divider' },
    { key: 'submenu', label: '更多', children: [
      { key: 'export', label: '导出' },
      { key: 'delete', label: '删除' }
    ]}
  ]}
  onClick={(key) => handleAction(key)}
/>
```

## 最佳实践

1. **无障碍**：提供键盘触发方式
2. **边界检测**：菜单不要超出屏幕
3. **高亮当前**：显示当前选中项
4. **禁用状态**：禁用项显示但不可点击
5. **性能优化**：大菜单使用虚拟滚动

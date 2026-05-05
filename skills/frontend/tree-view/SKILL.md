# Tree View - 树形视图组件

## 用途说明

Tree View（树形视图组件）用于展示层级结构数据，支持展开/收起、勾选、多选、异步加载等功能。

## 核心能力

- **树形展示**：层级结构可视化
- **展开收起**：节点展开和收起
- **勾选选择**：支持复选框选择
- **拖拽操作**：支持拖拽重新排序
- **异步加载**：子节点按需异步加载

## 使用方式

```
请使用 tree-view 创建树形视图
选择模式：[single/multiple/check]
可拖拽：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| data | array | 是 | - | 树形数据 |
| selectMode | string | 否 | single | 选择模式 |
| draggable | boolean | 否 | false | 是否可拖拽 |
| loadData | function | 否 | - | 异步加载函数 |

## 使用示例

```jsx
import { Tree } from 'tree-view';

<Tree
  data={treeData}
  selectMode="multiple"
  draggable
  loadData={fetchChildren}
  onSelect={(keys, nodes) => handleSelect(keys, nodes)}
  onDrop={(dragKey, dropKey, dropPos) => handleDrop(dragKey, dropKey)}
/>
```

## 最佳实践

1. **虚拟化**：大数据量使用虚拟列表
2. **懒加载**：按需加载子节点
3. **键盘导航**：方向键和 Enter 操作
4. **无障碍**：ARIA tree role
5. **搜索定位**：支持搜索并高亮节点

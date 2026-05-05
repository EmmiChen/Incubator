# Virtual Scroll - 虚拟滚动列表

## 用途说明

Virtual Scroll（虚拟滚动）用于渲染大量数据的列表，通过只渲染可视区域内的元素，大幅提升性能，支持百万级数据流畅滚动。

## 核心能力

- **窗口化渲染**：只渲染可视区域内的元素
- **动态高度支持**：支持不确定高度的列表项
- **无限滚动**：数据无限追加加载
- **平滑滚动**：支持平滑滚动动画
- **缓存机制**：预渲染可视区域外的少量元素

## 使用方式

```
请使用 virtual-scroll 创建虚拟滚动列表
数据源：[数据数组]
每项高度：[固定高度或动态]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| data | array | 是 | - | 数据数组 |
| itemHeight | number | 否 | 50 | 固定行高（px） |
| buffer | number | 否 | 5 | 缓冲项数量 |
| threshold | number | 否 | 200 | 触发加载阈值（px） |

## 使用示例

### 基础用法
```jsx
import { VirtualList } from 'virtual-scroll';

<VirtualList
  data={largeDataArray}
  itemHeight={60}
  renderItem={(item, index) => (
    <div className="list-item">{item.name}</div>
  )}
/>
```

### 动态高度
```jsx
<VirtualList
  data={mixedContent}
  dynamicHeight
  estimatedItemHeight={100}
  renderItem={(item) => (
    <div className="dynamic-item">{item.content}</div>
  )}
/>
```

### 无限滚动
```jsx
<VirtualList
  data={data}
  hasMore={hasNextPage}
  loadMore={fetchMoreData}
  isLoading={loading}
  renderItem={renderItem}
/>
```

## 最佳实践

1. **固定高度优先**：性能最优
2. **合理缓冲区**：通常 3-10 项
3. **避免复杂渲染**：列表项尽量简单
4. **使用 key**：确保正确的 DOM 更新
5. **懒加载图片**：配合图片懒加载使用

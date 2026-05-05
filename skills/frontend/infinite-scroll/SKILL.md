# Infinite Scroll - 无限滚动组件

## 用途说明

Infinite Scroll（无限滚动）用于实现数据的自动加载和滚动展示，当用户滚动到底部时自动加载下一页数据，提供无缝的内容浏览体验。

## 核心能力

- **自动检测**：滚动到底部自动触发加载
- **分页加载**：支持 API 分页加载
- **加载状态**：显示加载中/无更多数据状态
- **错误处理**：加载失败支持重试
- **防抖节流**：避免频繁触发加载

## 使用方式

```
请使用 infinite-scroll 创建无限滚动列表
数据源：[API 或本地数据]
加载方式：[滚动检测/点击加载]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| loadMore | function | 是 | - | 加载函数 |
| hasMore | boolean | 是 | - | 是否还有更多数据 |
| isLoading | boolean | 否 | false | 是否正在加载 |
| threshold | number | 否 | 200 | 触发阈值（px） |
| debounce | number | 否 | 200 | 防抖时间（ms） |

## 使用示例

### React 用法
```jsx
import { InfiniteScroll } from 'infinite-scroll';

<InfiniteScroll
  loadMore={fetchNextPage}
  hasMore={hasNextPage}
  isLoading={isFetchingNextPage}
  threshold={300}
>
  {data.map(item => (
    <Card key={item.id} data={item} />
  ))}
</InfiniteScroll>
```

### Vue 用法
```vue
<template>
  <infinite-scroll
    :load-more="loadMore"
    :has-more="hasMore"
    :loading="loading"
  >
    <div v-for="item in items" :key="item.id">
      {{ item.name }}
    </div>
  </infinite-scroll>
</template>
```

## 最佳实践

1. **提供加载指示**：让用户知道正在加载
2. **显示数据量**：告知用户已加载多少条
3. **返回顶部**：提供快速回到顶部按钮
4. **适当边界**：避免一次性加载过多
5. **可中断**：用户快速滚动时适当节流

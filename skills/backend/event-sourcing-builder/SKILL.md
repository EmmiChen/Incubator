# Event Sourcing Builder - 事件溯源构建器

## 用途说明

Event Sourcing Builder 用于构建基于事件溯源架构的应用，将所有状态变更记录为事件序列，支持完整的业务追溯。

## 核心能力

- **事件存储**：持久化事件序列
- **聚合根**：基于聚合根管理状态
- **快照支持**：定期快照优化性能
- **事件回放**：从事件重建状态
- **快照重建**：从快照恢复状态

## 使用方式

```
请使用 event-sourcing-builder 构建事件溯源
聚合根：[aggregate-name]
事件存储：[event-store-type]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| aggregateName | string | 是 | - | 聚合根名称 |
| eventStore | string | 否 | mongodb | 事件存储 |
| snapshotInterval | number | 否 | 100 | 快照间隔 |

## 使用示例

```javascript
import { EventSourcing } from 'event-sourcing-builder';

// 定义聚合根
class OrderAggregate {
  constructor(id) {
    this.id = id;
    this.state = { items: [], total: 0 };
  }

  apply(event) {
    switch (event.type) {
      case 'OrderCreated':
        this.state = event.data;
        break;
      case 'ItemAdded':
        this.state.items.push(event.data.item);
        this.state.total += event.data.price;
        break;
    }
  }
}

const aggregate = new EventSourcing('orders', {
  eventStore: 'mongodb',
  snapshotInterval: 50
});

await aggregate.save(new OrderCreated({ orderId: '1', items: [] }));
await aggregate.save(new ItemAdded({ item: 'Product A', price: 100 }));
```

## 最佳实践

1. **事件不可变**：事件一旦创建不可修改
2. **幂等性**：确保事件处理的幂等性
3. **版本控制**：考虑事件版本迁移
4. **性能优化**：合理使用快照
5. **事件命名**：使用有意义的过去式命名

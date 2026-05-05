# Distributed Lock - 分布式锁实现

## 用途说明

Distributed Lock 用于实现分布式环境下的互斥锁，支持 Redis、ZooKeeper、etcd 等多种实现。

## 核心能力

- **互斥锁**：保证同一时刻只有一个持有者
- **可重入**：同一进程可重复获取
- **自动续期**：防止锁过期导致的问题
- **公平锁**：按请求顺序获取锁
- **红锁**：多节点实现的更安全的锁

## 使用方式

```
请使用 distributed-lock 创建分布式锁
实现：[redis/zookeeper/etcd]
锁名：[lock-name]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| driver | string | 是 | redis | 驱动类型 |
| name | string | 是 | - | 锁名称 |
| ttl | number | 否 | 30000 | 锁过期时间（ms） |
| retryCount | number | 否 | 3 | 重试次数 |

## 使用示例

```javascript
import { DistributedLock } from 'distributed-lock';

const lock = new DistributedLock({
  driver: 'redis',
  name: 'payment-processing',
  ttl: 60000
});

async function processPayment(orderId) {
  const unlock = await lock.acquire();
  try {
    // 业务逻辑
    await doPayment(orderId);
  } finally {
    await unlock();
  }
}

// 使用 async/await 语法糖
await lock.withLock(async () => {
  await doPayment(orderId);
});
```

## 最佳实践

1. **锁粒度**：尽量细化锁的范围
2. **超时设置**：设置合理的锁超时
3. **异常处理**：确保锁最终释放
4. **性能考虑**：锁竞争会影响性能
5. **集群支持**：考虑单机和集群场景

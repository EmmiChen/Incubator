# Cache Strategy Designer

## 用途说明

Cache Strategy Designer 提供完整的缓存解决方案设计，包括缓存模式选择、过期策略、缓存失效处理和分布式缓存实现。

## 使用方法

### 第一步：分析缓存需求

```
为用户服务设计缓存策略
数据类型：用户配置、热门数据
一致性要求：高
响应时间要求：<10ms
```

### 第二步：选择缓存模式

| 模式 | 适用场景 | 一致性 | 复杂度 |
|------|----------|--------|--------|
| Cache-Aside | 读多写少 | 最终一致 | 低 |
| Read-Through | 读多写少 | 最终一致 | 中 |
| Write-Through | 写多读多 | 强一致 | 中 |
| Write-Behind | 写入频繁 | 最终一致 | 高 |

### 第三步：实现缓存层

```typescript
const cache = new CacheStrategy({
  pattern: 'cache_aside',
  store: 'redis',
  ttl: 3600,
  maxSize: 10000
});
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| pattern | string | 是 | 缓存模式 | cache_aside |
| store | string | 否 | 存储后端 | redis |
| ttl | number | 否 | 默认过期时间(秒) | 3600 |
| prefix | string | 否 | 缓存键前缀 | user |

## 代码示例

### Cache Manager

```typescript
// cache/CacheManager.ts
import Redis from 'ioredis';

export type CachePattern = 'cache_aside' | 'read_through' | 'write_through' | 'write_behind';

interface CacheOptions {
  pattern: CachePattern;
  store: 'redis' | 'memory';
  defaultTtl: number;
  keyPrefix: string;
}

export class CacheManager {
  private redis: Redis;
  private memory = new Map<string, { value: any; expiresAt: number }>();

  constructor(private options: CacheOptions) {
    this.redis = new Redis(process.env.REDIS_URL);
  }

  private key(key: string): string {
    return `${this.options.keyPrefix}:${key}`;
  }

  async get<T>(key: string): Promise<T | null> {
    const fullKey = this.key(key);
    
    if (this.options.store === 'memory') {
      const entry = this.memory.get(fullKey);
      if (!entry) return null;
      if (entry.expiresAt < Date.now()) {
        this.memory.delete(fullKey);
        return null;
      }
      return entry.value as T;
    }

    const value = await this.redis.get(fullKey);
    return value ? JSON.parse(value) : null;
  }

  async set(key: string, value: any, ttl?: number): Promise<void> {
    const fullKey = this.key(key);
    const expiry = ttl || this.options.defaultTtl;
    const serialized = JSON.stringify(value);

    if (this.options.store === 'memory') {
      this.memory.set(fullKey, {
        value: serialized,
        expiresAt: Date.now() + expiry * 1000
      });
      return;
    }

    await this.redis.setex(fullKey, expiry, serialized);
  }

  async delete(key: string): Promise<void> {
    const fullKey = this.key(key);
    this.options.store === 'memory'
      ? this.memory.delete(fullKey)
      : await this.redis.del(fullKey);
  }

  async clear(): Promise<void> {
    if (this.options.store === 'memory') {
      this.memory.clear();
      return;
    }

    const pattern = `${this.options.keyPrefix}:*`;
    const keys = await this.redis.keys(pattern);
    if (keys.length) await this.redis.del(...keys);
  }

  async deletePattern(pattern: string): Promise<void> {
    const fullPattern = this.key(pattern);
    const keys = await this.redis.keys(fullPattern);
    if (keys.length) await this.redis.del(...keys);
  }
}
```

### Cache-Aside Pattern

```typescript
// patterns/CacheAside.ts
export class CacheAsidePattern<T> {
  constructor(
    private cache: CacheManager,
    private dataSource: DataSource<T>
  ) {}

  async get(id: string): Promise<T | null> {
    // Try cache first
    let data = await this.cache.get<T>(id);
    
    if (data !== null) {
      return data;
    }

    // Cache miss - fetch from source
    data = await this.dataSource.findById(id);
    
    if (data) {
      await this.cache.set(id, data);
    }

    return data;
  }

  async set(id: string, data: T, ttl?: number): Promise<void> {
    await this.cache.set(id, data, ttl);
  }

  async invalidate(id: string): Promise<void> {
    await this.cache.delete(id);
  }

  async refresh(id: string): Promise<T | null> {
    await this.invalidate(id);
    return this.get(id);
  }
}

// Usage
const userCache = new CacheAsidePattern<User>(
  cacheManager,
  userRepository
);

const user = await userCache.get('user-123');
```

### Write-Behind Pattern

```typescript
// patterns/WriteBehind.ts
import { Queue } from '../queue/Queue';

interface WriteOperation {
  type: 'create' | 'update' | 'delete';
  key: string;
  data?: any;
  timestamp: number;
}

export class WriteBehindPattern<T> {
  private queue: Queue<WriteOperation>;
  private localCache = new Map<string, T>();

  constructor(
    private cache: CacheManager,
    private dataSource: DataSource<T>,
    private options: WriteBehindOptions = {}
  ) {
    this.queue = new Queue<WriteOperation>(
      this.processBatch.bind(this),
      {
        batchSize: options.batchSize || 100,
        flushInterval: options.flushInterval || 5000
      }
    );
  }

  async get(id: string): Promise<T | null> {
    // Local cache first
    if (this.localCache.has(id)) {
      return this.localCache.get(id)!;
    }

    // Try cache
    let data = await this.cache.get<T>(id);
    if (data) {
      this.localCache.set(id, data);
      return data;
    }

    // Fetch from source
    data = await this.dataSource.findById(id);
    if (data) {
      await this.cache.set(id, data);
      this.localCache.set(id, data);
    }

    return data;
  }

  async set(id: string, data: T): Promise<void> {
    // Update local cache immediately
    this.localCache.set(id, data);
    await this.cache.set(id, data);

    // Queue for background write
    this.queue.enqueue({
      type: 'update',
      key: id,
      data,
      timestamp: Date.now()
    });
  }

  async delete(id: string): Promise<void> {
    this.localCache.delete(id);
    await this.cache.delete(id);

    this.queue.enqueue({
      type: 'delete',
      key: id,
      timestamp: Date.now()
    });
  }

  private async processBatch(operations: WriteOperation[]): Promise<void> {
    // Batch write to database
    await this.dataSource.batchWrite(operations);
  }
}
```

### Cache Invalidation Strategies

```typescript
// cache/Invalidation.ts
export class CacheInvalidation {
  // 1. TTL-based expiration
  static ttl(key: string, ttlSeconds: number): void {
    // Handled automatically by cache.set with TTL
  }

  // 2. Event-based invalidation
  static onEvent(cache: CacheManager, eventBus: EventBus): void {
    eventBus.subscribe('user.updated', async ({ userId }) => {
      await cache.delete(`user:${userId}`);
    });
    
    eventBus.subscribe('user.deleted', async ({ userId }) => {
      await cache.delete(`user:${userId}`);
      await cache.deletePattern(`user:${userId}:*`);
    });
  }

  // 3. Version-based invalidation
  static versioned<T>(
    cache: CacheManager,
    key: string,
    version: number
  ): string {
    return `${key}:v${version}`;
  }

  // 4. Dependency-based invalidation
  static invalidateDependencies(
    cache: CacheManager,
    dependencies: Map<string, string[]>
  ): void {
    return (changedKey: string) => {
      const dependentKeys = dependencies.get(changedKey) || [];
      dependentKeys.forEach(key => cache.delete(key));
    };
  }

  // 5. Stale-while-revalidate pattern
  static async staleWhileRevalidate<T>(
    cache: CacheManager,
    key: string,
    fetcher: () => Promise<T>,
    staleTtl: number = 300,
    revalidateTtl: number = 3600
  ): Promise<T> {
    const cached = await cache.get<{ data: T; cachedAt: number }>(key);
    const now = Date.now();

    if (!cached) {
      const data = await fetcher();
      await cache.set(key, { data, cachedAt: now }, revalidateTtl);
      return data;
    }

    const age = (now - cached.cachedAt) / 1000;

    if (age > staleTtl) {
      // Refresh in background (fire and forget)
      fetcher().then(data => 
        cache.set(key, { data, cachedAt: Date.now() }, revalidateTtl)
      );
    }

    return cached.data;
  }
}
```

### Multi-Level Cache

```typescript
// cache/MultiLevelCache.ts
export class MultiLevelCache<T> {
  constructor(
    private l1: MemoryCache,
    private l2: RedisCache,
    private options: MultiLevelOptions = {}
  ) {}

  async get(key: string): Promise<T | null> {
    // L1 (Memory) first
    let data = await this.l1.get<T>(key);
    if (data !== null) return data;

    // L2 (Redis) second
    data = await this.l2.get<T>(key);
    if (data !== null) {
      // Populate L1
      await this.l1.set(key, data, this.options.l1Ttl || 60);
      return data;
    }

    return null;
  }

  async set(key: string, value: T): Promise<void> {
    await Promise.all([
      this.l1.set(key, value, this.options.l1Ttl || 60),
      this.l2.set(key, value, this.options.l2Ttl || 3600)
    ]);
  }

  async delete(key: string): Promise<void> {
    await Promise.all([
      this.l1.delete(key),
      this.l2.delete(key)
    ]);
  }
}
```

## 最佳实践

1. **缓存粒度**：选择合适的缓存粒度，平衡命中率和内存使用
2. **键命名规范**：使用有意义的键名，包含版本或命名空间
3. **TTL 设置**：根据数据更新频率设置合理的 TTL
4. **容量规划**：预估缓存容量，避免内存溢出
5. **一致性**：强一致性场景使用写穿透或写回策略
6. **监控**：监控缓存命中率、内存使用和延迟
7. **降级**：缓存不可用时优雅降级到数据库
8. **预热**：服务启动时预加载热点数据

# 缓存架构设计

## 多级缓存架构

```
┌─────────────────────────────────────────────────────┐
│                    缓存层级                           │
├─────────────────────────────────────────────────────┤
│ L1: 本地缓存（进程内）                                 │
│     - Caffeine / Guava Cache                         │
│     - TTL: 秒级                                       │
│     - 命中率: 热点数据                                 │
├─────────────────────────────────────────────────────┤
│ L2: 分布式缓存                                        │
│     - Redis Cluster / Memcached                     │
│     - TTL: 分钟级                                     │
│     - 命中率: 热点 + 通用数据                          │
├─────────────────────────────────────────────────────┤
│ L3: CDN 缓存                                         │
│     - 静态资源、API 响应                              │
│     - TTL: 小时/天级                                  │
└─────────────────────────────────────────────────────┘
```

## 缓存模式

### Cache-Aside
```python
def get_user(user_id):
    # 1. 先查缓存
    user = redis.get(f"user:{user_id}")
    if user:
        return user
    
    # 2. 缓存未命中，查数据库
    user = db.query("SELECT * FROM users WHERE id = ?", user_id)
    
    # 3. 写入缓存
    redis.setex(f"user:{user_id}", 3600, user)
    return user
```

### Read-Through
```python
def get_user(user_id):
    return cache.get_or_load(f"user:{user_id}", 
        lambda: db.query("SELECT * FROM users WHERE id = ?", user_id))
```

### Write-Through
```python
def update_user(user_id, data):
    # 同步写数据库和缓存
    db.update("UPDATE users SET ... WHERE id = ?", user_id)
    cache.set(f"user:{user_id}", data)
```

## 分布式锁

```python
# Redis 分布式锁
def acquire_lock(key, timeout=30):
    token = str(uuid.uuid4())
    if redis.set(key, token, nx=True, ex=timeout):
        return token
    return None

def release_lock(key, token):
    script = """
    if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
    else
        return 0
    end
    """
    redis.eval(script, 1, key, token)
```

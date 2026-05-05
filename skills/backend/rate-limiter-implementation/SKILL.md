# Rate Limiter Implementation

限流器实现，提供多种限流算法和存储后端。

## 用途
- 实现固定窗口限流
- 实现滑动窗口限流
- 实现令牌桶算法
- 多存储后端支持

## 使用方法

### 1. 配置限流器
```javascript
const limiter = new RateLimiter({
  windowMs: 60000,    // 1分钟
  max: 100,            // 最大100次
  strategy: 'sliding'  // 滑动窗口
});
```

### 2. 应用限流
```javascript
app.use('/api', limiter.check((req) => req.ip));
```

### 3. 自定义响应
```javascript
limiter.onLimitExceeded((req, res) => {
  res.status(429).json({
    error: '请求过于频繁',
    retryAfter: 60
  });
});
```

## 限流算法

| 算法 | 说明 | 适用场景 |
|------|------|---------|
| fixed | 固定窗口 | 简单限流 |
| sliding | 滑动窗口 | 精确限流 |
| token_bucket | 令牌桶 | 突发流量 |
| leaky_bucket | 漏桶 | 匀速处理 |

## 触发关键词
- "限流"
- "rate limit"
- "流量控制"
- "API限制"

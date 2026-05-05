# Error Recovery Handler

错误恢复处理器，智能处理和恢复AI执行中的错误。

## 用途
- 错误自动分类和诊断
- 智能重试策略
- 回退机制实现
- 错误日志追踪

## 使用方法

### 1. 初始化处理器
```javascript
const handler = new ErrorRecoveryHandler({
  maxRetries: 3,
  backoff: 'exponential',
  fallbackEnabled: true
});
```

### 2. 执行带错误处理
```javascript
try {
  const result = await handler.execute(async () => {
    return await riskyOperation();
  });
} catch (error) {
  // 错误已被处理
  console.log(error.recoveryAction);
}
```

### 3. 自定义恢复策略
```javascript
handler.registerRecovery({
  type: 'TimeoutError',
  retry: true,
  fallback: () => defaultValue
});
```

## 错误分类

| 错误类型 | 自动处理 |
|---------|---------|
| TimeoutError | 重试3次，指数退避 |
| RateLimitError | 等待后重试 |
| ValidationError | 返回格式错误 |
| NetworkError | 网络恢复后重试 |
| UnknownError | 记录并返回兜底值 |

## 触发关键词
- "错误处理"
- "错误恢复"
- "重试策略"
- "容错机制"

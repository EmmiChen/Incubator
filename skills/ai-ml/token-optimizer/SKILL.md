# Token Optimizer

Token 优化器，优化 LLM 调用的 Token 消耗。

## 用途
- 计算 Token 消耗
- 压缩 Prompt
- 缓存响应
- 预算控制

## 使用方法

### 1. 估算消耗
```javascript
const optimizer = new TokenOptimizer();

const estimate = optimizer.estimate({
  prompt: '请帮我写一段代码...',
  model: 'gpt-4'
});

console.log(estimate.inputTokens);  // 输入Token数
console.log(estimate.cost);          // 预估费用
```

### 2. 压缩 Prompt
```javascript
const compressed = optimizer.compress({
  prompt: longPrompt,
  strategy: 'remove_redundancy',
  targetTokens: 2000
});
```

### 3. 缓存管理
```javascript
optimizer.enableCache({
  backend: 'redis',
  ttl: 3600
});
```

## 压缩策略

| 策略 | 说明 |
|------|------|
| remove_redundancy | 移除冗余 |
| shorten_examples | 精简示例 |
| use_markers | 使用标记 |
| summarize | 摘要压缩 |

## 触发关键词
- "token优化"
- "token optimizer"
- "压缩prompt"
- "成本优化"

# Token Budget Manager

Token预算管理器，用于精确控制和优化AI对话的Token消耗。

## 用途
- 实时监控Token消耗
- 设置预算上限和警告阈值
- 智能分配Token给不同任务阶段
- 生成Token使用报告

## 使用方法

### 1. 初始化预算
```javascript
const budget = new TokenBudget({
  maxTokens: 4000,
  warningThreshold: 0.8,  // 80%警告
  criticalThreshold: 0.95 // 95%临界
});
```

### 2. 分配Token
```javascript
// 分配给不同组件
budget.allocate('analysis', 1000);
budget.allocate('execution', 2000);
budget.allocate('summary', 500);
```

### 3. 监控消耗
```javascript
budget.onWarning((remaining) => {
  console.log(`Token剩余: ${remaining}`);
});

budget.onCritical(() => {
  console.log('Token即将耗尽，切换精简模式');
});
```

## 参数说明

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| maxTokens | number | 4000 | 最大Token预算 |
| warningThreshold | number | 0.8 | 警告阈值比例 |
| criticalThreshold | number | 0.95 | 临界阈值比例 |

## 最佳实践

1. **分层预算**：将Token分配给不同任务阶段
2. **预留空间**：为总结和意外留10%空间
3. **渐进警告**：设置多级警告，提前干预
4. **日志追踪**：记录每次Token使用，便于分析

## 触发关键词
- "token预算"
- "控制消耗"
- "Token分配"

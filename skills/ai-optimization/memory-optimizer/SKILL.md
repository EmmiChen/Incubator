# Memory Efficiency Optimizer

内存效率优化器，通过智能管理对话历史提升长期对话质量。

## 用途
- 智能压缩对话历史
- 保留关键信息，移除冗余
- 维护对话上下文连贯性
- 优化长期记忆利用率

## 使用方法

### 1. 初始化优化器
```javascript
const optimizer = new MemoryEfficiencyOptimizer({
  preserveFirst: 2,      // 保留前2轮
  preserveLast: 3,        // 保留后3轮
  preserveDecisions: true, // 保留决策
  preserveConstraints: true // 保留约束
});
```

### 2. 优化对话历史
```javascript
const optimized = optimizer.optimize(conversationHistory, {
  targetLength: 2000,
  preserveIntent: true
});
```

### 3. 生成摘要存档
```javascript
const summary = optimizer.generateSummary(optimized, {
  includeKeyDecisions: true,
  includeOpenIssues: true
});
```

## 核心策略

| 策略 | 说明 | 适用场景 |
|------|------|---------|
| 保留首尾 | 保留开头和结尾 | 一般对话 |
| 决策优先 | 保留关键决策点 | 复杂任务 |
| 意图保护 | 保留用户原始意图 | 多轮讨论 |
| 问题追踪 | 保留开放问题 | 迭代开发 |

## 触发关键词
- "优化记忆"
- "历史压缩"
- "上下文整理"
- "记忆管理"

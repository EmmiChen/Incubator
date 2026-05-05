# AI 系统优化

用于优化 AI 对话系统性能和稳定性的 Skills。

## Agent

本目录由 **ai-optimization-agent** 统一管理：

| 属性 | 值 |
|------|-----|
| **名称** | ai-optimization-agent |
| **角色** | AI 优化工程师 |
| **版本** | 1.0.0 |
| **上级管理** | pm-agent |

## Skills 列表

| Skill 名称 | 描述 | 状态 |
|-----------|------|------|
| response-optimizer | 响应优化器 - AI对话响应优化 | ✅ |
| context-cleaner | 上下文清理器 - 防止对话崩溃 | ✅ |
| token-budget-manager | Token预算管理器 | ✅ |
| memory-optimizer | 内存效率优化器 | ✅ |
| parallel-controller | 并行执行控制器 | ✅ |
| format-optimizer | 响应格式优化器 | ✅ |
| cache-manager | 缓存策略管理器 | ✅ |
| error-recovery | 错误恢复处理器 | ✅ |
| prefetch-planner | 预取策略规划器 | ✅ |

## 统计

| 指标 | 值 |
|------|-----|
| 总Skills数 | 9 |
| 已完成 | 9 |
| 开发中 | 0 |

## 用途
- 提升响应速度
- 优化 Token 使用效率
- 防止对话崩溃
- 管理上下文长度
- 并行任务控制
- 错误恢复

## 自动执行机制

AI优化类 Skill 设计为**每次对话自动触发**：
1. **response-optimizer** 在对话开始时自动执行
2. **context-cleaner** 在对话过程中持续监控

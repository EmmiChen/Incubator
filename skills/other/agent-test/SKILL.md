# Agent 协作测试 Skill

用于验证多 Agent 协作机制的测试套件。

## 用途
- 验证 Agent 路由分发是否正确
- 验证 Agent 间消息传递是否正常
- 测量协作执行效率
- 追踪任务执行链路

## 测试任务

### 测试 1：简单路由
**输入**：「帮我分析这个项目」
**期望**：触发 `project-analyzer` → 返回分析结果

### 测试 2：多 Agent 协作
**输入**：「设计一个电商系统，包含架构和技术选型」
**期望**：
1. 主控 Agent 分析任务
2. 分发到 Architecture Agent（架构设计）
3. 分发到 AI Optimization Agent（性能评估）
4. 汇总结果返回

### 测试 3：并行执行
**输入**：「同时分析项目架构和性能瓶颈」
**期望**：Architecture Agent 和 Performance Agent 并行执行

## 观测指标

| 指标 | 目标 | 说明 |
|------|------|------|
| 任务分发延迟 | < 500ms | 从输入到 Agent 接收 |
| Agent 响应时间 | < 5s | 从分发到结果返回 |
| 协作成功率 | 100% | 所有 Agent 正常响应 |
| 结果准确性 | > 90% | 结果符合任务需求 |

## 使用方法

```bash
# 触发协作测试
执行任务：[测试任务描述]

# 观察输出中的协作标记
[🔄 分发至 Architecture Agent]
[🔄 分发至 AI Optimization Agent]
[✅ Architecture Agent 返回]
[✅ 汇总完成]
```

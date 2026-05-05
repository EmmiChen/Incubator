# Result Aggregator (结果聚合器)

## 概述

收集和汇总来自各 Agents 的执行结果，提供统一的输出格式和状态报告。

## Skill 元信息

| 属性 | 值 |
|------|-----|
| **名称** | result-aggregator |
| **类型** | 聚合型 Skill |
| **版本** | 1.0.0 |
| **所属** | pm-agent |
| **职责** | 结果收集与汇总 |

## 核心能力

### 📥 结果收集
接收并存储各 Agent 的执行结果：
- 任务 ID 和状态
- 输出数据
- 执行日志
- 产物列表

### 🔄 状态追踪
跟踪整体任务执行状态：
- 待处理 / 执行中 / 已完成 / 失败
- 进度百分比
- 预计剩余时间

### 📊 结果汇总
合并多个 Agent 的输出：
- 按依赖关系排序
- 提取关键信息
- 生成统一报告

## 接收格式

### Agent 回调
```json
{
  "task_id": "uuid",
  "agent": "frontend-agent",
  "status": "completed",
  "output": {
    "artifacts": ["component.tsx", "styles.css"],
    "summary": "生成了用户头像组件"
  },
  "logs": ["组件开发完成", "单元测试通过"],
  "timestamp": "2026-05-05T02:00:00Z"
}
```

## 输出格式

### 聚合报告
```json
{
  "dispatch_id": "uuid",
  "status": "completed",
  "progress": 100,
  "results": [
    {
      "task_id": "T1",
      "agent": "marketing-agent",
      "status": "completed",
      "output": { ... }
    },
    {
      "task_id": "T2", 
      "agent": "product-agent",
      "status": "completed",
      "output": { ... }
    }
  ],
  "artifacts": ["竞品分析报告.pdf", "PRD文档.md"],
  "summary": "完成了竞品分析和 PRD 生成",
  "duration": 450
}
```

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05*

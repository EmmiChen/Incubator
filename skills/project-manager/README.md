# 项目管理 Skills 目录

> 角色：项目经理（Project Manager）
> Skills 总数：9
> 整合 Agent：**pm-agent**（管辖全部 12 个专业 Agents）

## 目录结构

```
project-manager/
├── README.md                       # 本目录说明
├── timeline-planner/               # 时间线规划器
├── resource-allocator/            # 资源分配器
├── stakeholder-manager/            # 干系人管理器
├── retrospective-facilitator/      # 回顾会议主持
├── capacity-calculator/            # 容量计算器
├── conflict-resolver/              # 冲突解决器
├── agent-registry/                 # Agent 注册中心（新）
├── task-dispatcher/               # 任务分发器（新）
├── result-aggregator/             # 结果聚合器（新）
└── pm-agent/                       # 整合 Agent
```

---

## Skills 列表

### 项目管理基础 Skills

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 1 | timeline-planner | 时间线规划器 | 甘特图、关键路径、里程碑 |
| 2 | resource-allocator | 资源分配器 | 人力/设备/预算分配 |
| 3 | stakeholder-manager | 干系人管理器 | 干系人分析、沟通计划 |
| 4 | retrospective-facilitator | 回顾会议主持 | Sprint 回顾、改进计划 |
| 5 | capacity-calculator | 容量计算器 | 团队容量、燃尽图 |
| 6 | conflict-resolver | 冲突解决器 | 冲突分析、解决方案 |

### Agent 协作 Skills（新）

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 7 | agent-registry | Agent 注册中心 | 自动扫描维护 Agents 元信息、智能路由 |
| 8 | task-dispatcher | 任务分发器 | 任务分解、Agent 路由、并行/串行分发 |
| 9 | result-aggregator | 结果聚合器 | 结果收集、状态追踪、报告汇总 |

---

## 整合 Agent

### pm-agent

**职责**：整合项目管理全流程能力 + **跨 Agent 协作调度**，是整个 Agent 体系的「总指挥」

**管辖范围**：统一管理全部 12 个专业 Agents

| 管辖 Agent | 角色 |
|------------|------|
| frontend-agent | 前端开发工程师 |
| backend-agent | 后端开发工程师 |
| architecture-agent | 架构师 |
| devops-agent | 运维工程师 |
| ai-ml-agent | AI/ML 工程师 |
| ai-optimization-agent | AI 优化工程师 |
| product-agent | 产品经理 |
| productivity-agent | 效率工程师 |
| ui-ux-agent | UI/UX 设计师 |
| marketing-agent | 市场营销专员 |
| qa-agent | QA 工程师 |

**聚合 Skills**：
- 项目管理：timeline-planner, resource-allocator, stakeholder-manager, retrospective-facilitator, capacity-calculator, conflict-resolver
- Agent 协作：agent-registry, task-dispatcher, result-aggregator

**使用场景**：

```markdown
# 项目管理
- 新项目启动规划
- Sprint 规划与回顾
- 资源冲突协调
- 干系人沟通

# Agent 协作（推荐）
- 请使用 pm-agent 帮我规划一个电商系统项目
- 请使用 pm-agent 协调前端和后端开发
- 请使用 pm-agent 监控整个项目的进度
```

---

## Agent 协作流程

```
用户请求 → pm-agent
           ↓
    agent-registry（发现可用 Agents）
           ↓
    task-dispatcher（分解任务并路由）
           ↓
    ┌──────┴──────┐
    ↓             ↓
 子Agent 1    子Agent 2（并行）
    ↓             ↓
    └──────┬──────┘
           ↓
    result-aggregator（汇总结果）
           ↓
    pm-agent → 返回最终交付物
```

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05*

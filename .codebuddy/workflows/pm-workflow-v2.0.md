# pm-workflow-v2.0 企业级 Agent 协作工作流

> **版本**：v2.0
> **更新时间**：2026-05-05
> **核心能力**：完整串联 12 个专业 Agents 和 310+ Skills，实现自动化协作

---

## 概述

pm-workflow-v2.0 是企业级 Agent 协作工作流系统，通过 pm-agent 统一调度所有专业 Agents 和 Skills，实现从需求到交付的完整自动化流程。

### 核心能力

| 能力 | 说明 |
|------|------|
| **Agent 自动调度** | 根据需求类型自动路由到合适的 Agent |
| **Skills 智能编排** | 按依赖关系自动调用 Skills |
| **Team 并行协作** | 动态创建 Team，多任务并行执行 |
| **结果自动聚合** | 收集汇总所有执行结果 |
| **完整日志追踪** | 结构化日志，实时状态更新 |

---

## 工作流配置

```yaml
# ============================================================
# pm-workflow-v2.0 配置
# ============================================================

name: pm-workflow-v2.0
version: "2.0"
description: 企业级 Agent 协作工作流

# 全局设置
settings:
  log_level: info
  log_format: structured
  max_parallel_tasks: 5
  task_timeout: 3600  # 秒
  retry_count: 3
  team_mode: true

# ============================================================
# 阶段一：需求理解
# ============================================================
stage_1_requirements:
  id: stage-1
  name: 需求理解
  description: 解析需求，确定主导 Agent 和协作 Agents
  
  # 自动触发条件
  trigger:
    - type: keyword
      keywords: ["开发", "新建", "创建", "实现", "做"]
    - type: agent_request
      agent: pm-agent
  
  # Skills 调用链
  skills_chain:
    - skill: agent-registry
      purpose: 扫描可用 Agents，建立能力矩阵
      parallel: false
      output: available_agents.json
      
    - skill: task-dispatcher
      purpose: 分解任务并确定路由
      parallel: false
      output: task_list.yaml
      
    - skill: prd-generator
      purpose: 生成结构化需求文档
      parallel: false
      output: PRD.md
      depends_on: [task-dispatcher]
      
    - skill: user-persona-builder
      purpose: 生成目标用户画像
      parallel: true
      output: user-persona.md
      
    - skill: market-analyzer
      purpose: 市场分析和竞品调研
      parallel: true
      output: market-report.md
  
  # Agent 路由规则
  agent_routing:
    rules:
      - condition: "frontend" in requirements
        primary: frontend-agent
       协作: [ui-ux-agent, qa-agent]
        
      - condition: "backend" in requirements or "api" in requirements
        primary: backend-agent
       协作: [architecture-agent, qa-agent]
        
      - condition: "架构" in requirements or "设计" in requirements
        primary: architecture-agent
       协作: [devops-agent]
        
      - condition: "产品" in requirements or "需求" in requirements
        primary: product-agent
       协作: [ui-ux-agent, marketing-agent]
        
      - condition: "测试" in requirements or "bug" in requirements
        primary: qa-agent
       协作: [对应领域 Agent]
        
      - condition: "部署" in requirements or "CI/CD" in requirements
        primary: devops-agent
       协作: [architecture-agent]
        
      - condition: "AI" in requirements or "机器学习" in requirements
        primary: ai-ml-agent
       协作: [ai-optimization-agent]
  
  # 默认并行执行
  parallel_execution: true

# ============================================================
# 阶段二：架构设计（关键前置）
# ============================================================
stage_2_architecture:
  id: stage-2
  name: 架构设计
  description: 输出技术方案设计文档
  
  # 仅当涉及新技术/架构时执行
  skip_conditions:
    - type: simple_change
      description: 简单的 UI 调整或文本修改
  
  # Skills 调用链
  skills_chain:
    - skill: tech-stack-selector
      purpose: 技术选型，框架/语言/工具对比评估
      parallel: true
      output: tech-stack-report.md
      
    - skill: system-architect
      purpose: 系统架构，C4 模型、组件划分
      parallel: true
      output: system-architecture.md
      
    - skill: database-architect
      purpose: 数据库架构，表结构、索引、分库分表
      parallel: true
      output: database-schema.md
      
    - skill: api-designer
      purpose: API 设计，RESTful/GraphQL、版本管理
      parallel: true
      output: api-spec.yaml
      depends_on: [tech-stack-selector]
      
    - skill: performance-architect
      purpose: 性能架构，缓存、异步、限流熔断
      parallel: true
      output: performance-architecture.md
      depends_on: [system-architect]
      
    - skill: devops-architect
      purpose: DevOps 架构，CI/CD、容器化、监控告警
      parallel: true
      output: devops-architecture.md
      depends_on: [system-architect]
      
    - skill: senior-architect
      purpose: 架构评审，确保满足需求和扩展性
      parallel: false
      output: architecture-review.md
      depends_on: [tech-stack-selector, system-architect, database-architect, api-designer]
      required: true  # 必须通过才能进入下一阶段
  
  # 架构评审检查清单
  review_checklist:
    - name: 需求满足
      description: 架构满足功能需求
      required: true
      
    - name: 可扩展性
      description: 具备一定前瞻性和可扩展性
      required: true
      
    - name: 风险可控
      description: 技术风险在可接受范围
      required: true
      
    - name: 成本合理
      description: 开发和维护成本在预算内
      required: true

# ============================================================
# 阶段三：开发执行（Team 模式并行）
# ============================================================
stage_3_development:
  id: stage-3
  name: 开发执行
  description: Team 模式并行开发
  
  # Team 配置
  team:
    auto_create: true
    team_name_pattern: "dev-{timestamp}"
    
    # Team 成员
    members:
      frontend_team:
        agent: frontend-agent
        count: 2
        skills:
          - component-development
          - code-review
          - performance-optimization
          
      backend_team:
        agent: backend-agent
        count: 2
        skills:
          - api-design-patterns
          - database-optimization
          - security-audit
          
      architecture_team:
        agent: architecture-agent
        count: 1
        skills:
          - system-architect
          - database-architect
          
      qa_team:
        agent: qa-agent
        count: 1
        skills:
          - unit-test-generator
          - e2e-test-designer
  
  # 任务派发策略
  dispatch:
    strategy: skill_based
    load_balance: true
    max_tasks_per_agent: 3
    
  # Skills 调用链
  skills_chain:
    - skill: task-dispatcher
      purpose: 分解任务到原子级别
      parallel: false
      output: task-breakdown.yaml
      
    - skill: resource-allocator
      purpose: 分配开发资源
      parallel: false
      output: resource-allocation.yaml
      depends_on: [task-dispatcher]
      
    - skill: component-development
      purpose: 前端组件开发
      agent: frontend-agent
      parallel: true
      output: frontend/components/
      
    - skill: api-design-patterns
      purpose: 后端 API 开发
      agent: backend-agent
      parallel: true
      output: backend/api/
      
    - skill: database-optimization
      purpose: 数据库实现
      agent: backend-agent
      parallel: true
      output: backend/models/
      
    - skill: code-review
      purpose: 代码审查
      agent: frontend-agent
      parallel: true
      output: code-review-report.md
      depends_on: [component-development, api-design-patterns]
  
  # 并行执行配置
  parallel_execution: true
  max_parallel_teams: 3

# ============================================================
# 阶段四：测试与交付
# ============================================================
stage_4_testing:
  id: stage-4
  name: 测试与交付
  description: 完整测试流程和质量保证
  
  # Skills 调用链
  skills_chain:
    - skill: unit-test-generator
      purpose: 生成单元测试
      parallel: true
      coverage_target: 80
      output: tests/unit/
      
    - skill: integration-test-designer
      purpose: 集成测试设计
      parallel: true
      coverage_target: 60
      output: tests/integration/
      depends_on: [unit-test-generator]
      
    - skill: e2e-test-designer
      purpose: E2E 测试设计
      parallel: true
      coverage_target: 100  # 关键路径 100%
      output: tests/e2e/
      depends_on: [integration-test-designer]
      
    - skill: security-scanner
      purpose: 安全扫描
      parallel: false
      check_items:
        - OWASP Top 10
        - SQL 注入
        - XSS 漏洞
        - CSRF 防护
      output: security-report.md
      
    - skill: performance-tester
      purpose: 性能测试
      parallel: false
      targets:
        - api_response_time: < 100ms
        - page_load_time: < 2s
        - concurrent_users: > 500
      output: performance-report.md
      
    - skill: test-report-aggregator
      purpose: 测试报告聚合
      parallel: false
      output: test-summary-report.md
      depends_on: [unit-test-generator, integration-test-designer, e2e-test-designer, security-scanner, performance-tester]
  
  # 测试覆盖率标准
  coverage_standards:
    unit_test: 80
    integration_test: 60
    e2e_test: 100  # 关键路径
    api_test: 100
  
  # 部署配置
  deployment:
    auto_deploy: true
    environment: test
    health_check: true
    rollback_on_failure: true

# ============================================================
# 结果聚合配置
# ============================================================
result_aggregation:
  enabled: true
  
  # 收集范围
  collect:
    - source: stage-1
      files:
        - PRD.md
        - task-list.yaml
        - user-persona.md
        - market-report.md
        
    - source: stage-2
      files:
        - tech-stack-report.md
        - system-architecture.md
        - database-schema.md
        - api-spec.yaml
        - architecture-review.md
        
    - source: stage-3
      files:
        - frontend/components/
        - backend/api/
        - code-review-report.md
        
    - source: stage-4
      files:
        - tests/unit/
        - tests/integration/
        - tests/e2e/
        - security-report.md
        - performance-report.md
        - test-summary-report.md
  
  # 输出格式
  output:
    format: markdown
    filename: "交付报告_{timestamp}.md"
    include_attachments: true

# ============================================================
# 日志配置
# ============================================================
logging:
  enabled: true
  level: info
  format: structured
  
  # 日志输出位置
  outputs:
    - type: file
      path: "logs/workflow-{date}.log"
      rotate: daily
      
    - type: console
      color: true
      
    - type: artifact
      description: 工作流执行日志
      visible: true
  
  # 日志格式模板
  template: |
    [{timestamp}] [{level}] [{stage}] [{agent}] {message}
    
  # 敏感信息过滤
  sensitive_fields:
    - password
    - token
    - api_key
    - secret

---

## Agent 协作路由表

| 需求关键词 | 主导 Agent | 自动协作 Agents | Team 模式 |
|-----------|-----------|----------------|-----------|
| 新产品、功能开发 | product-agent | frontend, backend, qa | ✅ |
| 前端、页面、组件、UI | frontend-agent | ui-ux-agent | ✅ |
| 后端、API、数据库、服务 | backend-agent | architecture-agent | ✅ |
| 架构、技术方案、设计 | architecture-agent | devops-agent | ✅ |
| 性能、优化、速度 | ai-optimization-agent | architecture-agent | ✅ |
| 测试、自动化、Bug | qa-agent | 对应领域 Agent | ✅ |
| 部署、CI/CD、容器 | devops-agent | architecture-agent | ✅ |
| AI、机器学习、模型 | ai-ml-agent | ai-optimization-agent | ✅ |
| 产品、需求、竞品、用户 | product-agent | ui-ux-agent, marketing-agent | ✅ |
| 市场、营销、推广 | marketing-agent | product-agent | ✅ |

---

## Skills 调用优先级

### 必须调用

| 阶段 | Skills |
|------|--------|
| 阶段一 | agent-registry, task-dispatcher |
| 阶段二 | tech-stack-selector, system-architect |
| 阶段三 | component-development, api-design-patterns |
| 阶段四 | unit-test-generator, e2e-test-designer |

### 可选调用

| 阶段 | Skills |
|------|--------|
| 阶段一 | market-analyzer, user-persona-builder, prd-generator |
| 阶段二 | database-architect, api-designer, performance-architect |
| 阶段三 | code-review, database-optimization, security-audit |
| 阶段四 | security-scanner, performance-tester |

---

## 完整执行流程

```
用户请求
    │
    ▼
┌─────────────────────────────────────────────────────────────────────┐
│ 阶段一：需求理解                                                      │
├─────────────────────────────────────────────────────────────────────┤
│ agent-registry → 扫描可用 Agents                                    │
│ task-dispatcher → 分解任务 + 路由                                   │
│ prd-generator → 生成需求文档                                         │
│ market-analyzer → 市场分析（可选）                                   │
└─────────────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────────────┐
│ 阶段二：架构设计（关键前置）                                          │
├─────────────────────────────────────────────────────────────────────┤
│ tech-stack-selector → 技术选型                                       │
│ system-architect → 系统架构                                          │
│ database-architect → 数据库设计                                      │
│ api-designer → API 规范                                             │
│ senior-architect → 架构评审 ✓                                       │
└─────────────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────────────┐
│ 阶段三：开发执行（Team 模式）                                         │
├─────────────────────────────────────────────────────────────────────┤
│ task-dispatcher → 任务分解                                           │
│ resource-allocator → 资源分配                                        │
│                                                                      │
│ ┌──────────┐  ┌──────────┐  ┌──────────┐                           │
│ │ 前端Team │  │ 后端Team │  │ 架构Team │  ← 并行执行               │
│ │          │  │          │  │          │                           │
│ │component │  │   api    │  │ database │                           │
│ │-develop  │  │ -design  │  │-architect│                           │
│ │          │  │          │  │          │                           │
│ │code-     │  │database- │  │system-   │                           │
│ │review    │  │optimize  │  │architect │                           │
│ └──────────┘  └──────────┘  └──────────┘                           │
│                                                                      │
│ result-aggregator → 持续汇总进度                                     │
└─────────────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────────────┐
│ 阶段四：测试与交付                                                    │
├─────────────────────────────────────────────────────────────────────┤
│ unit-test-generator → 单元测试                                       │
│ integration-test-designer → 集成测试                                 │
│ e2e-test-designer → E2E 测试                                         │
│ security-scanner → 安全扫描                                         │
│ performance-tester → 性能测试                                         │
│                                                                      │
│ test-report-aggregator → 测试报告聚合                                │
│ result-aggregator → 最终交付物                                       │
└─────────────────────────────────────────────────────────────────────┘
    │
    ▼
交付报告
```

---

## 日志输出格式

### 阶段日志

```
[2026-05-05 21:30:00] [STAGE-1] 需求理解 开始
[2026-05-05 21:30:01] [STAGE-1] 调用 skill: agent-registry
[2026-05-05 21:30:02] [STAGE-1] 扫描可用 Agents: 12 个
[2026-05-05 21:30:03] [STAGE-1] 调用 skill: task-dispatcher
[2026-05-05 21:30:05] [STAGE-1] 任务分解完成: 6 个子任务
[2026-05-05 21:30:06] [STAGE-1] Agent 路由确定:
[2026-05-05 21:30:06] [STAGE-1]   ├─ backend-agent → T01, T02
[2026-05-05 21:30:06] [STAGE-1]   ├─ frontend-agent → T03, T04
[2026-05-05 21:30:06] [STAGE-1]   └─ qa-agent → T05, T06
[2026-05-05 21:30:07] [STAGE-1] 调用 skill: prd-generator
[2026-05-05 21:30:10] [STAGE-1] PRD 文档已生成: PRD_20260505.md
[2026-05-05 21:30:11] [STAGE-1] ✅ 需求理解完成
```

### Team 执行日志

```
[2026-05-05 21:30:15] [TEAM] 创建 Team: dev-20260505-001
[2026-05-05 21:30:16] [TEAM] 成员:
[2026-05-05 21:30:16] [TEAM]   ├─ backend-team: backend-dev-1, backend-dev-2
[2026-05-05 21:30:16] [TEAM]   ├─ frontend-team: frontend-dev-1
[2026-05-05 21:30:16] [TEAM]   └─ qa-team: qa-dev-1
[2026-05-05 21:30:17] [TEAM] 广播: "需求文档已确认，开始执行"
[2026-05-05 21:30:18] [TEAM] 派发任务: T01 → backend-dev-1
[2026-05-05 21:30:18] [TEAM] 派发任务: T02 → backend-dev-1
[2026-05-05 21:30:18] [TEAM] 派发任务: T03 → frontend-dev-1
[2026-05-05 21:30:18] [TEAM] 派发任务: T04 → frontend-dev-1
[2026-05-05 21:30:18] [TEAM] 派发任务: T05 → qa-dev-1
[2026-05-05 21:30:18] [TEAM] 派发任务: T06 → qa-dev-1
```

### 结果聚合日志

```
[2026-05-05 22:30:00] [AGGREGATOR] 开始收集结果
[2026-05-05 22:30:01] [AGGREGATOR] 收到:
[2026-05-05 22:30:01] [AGGREGATOR]   ├─ backend-dev-1: T01 ✅, T02 ✅
[2026-05-05 22:30:01] [AGGREGATOR]   ├─ frontend-dev-1: T03 ✅, T04 ✅
[2026-05-05 22:30:01] [AGGREGATOR]   └─ qa-dev-1: T05 ✅, T06 ✅
[2026-05-05 22:30:02] [AGGREGATOR] 生成聚合报告
[2026-05-05 22:30:03] [AGGREGATOR] ✅ 结果聚合完成
```

---

## 使用方法

### 标准触发

```
请使用 pm-agent 帮我开发一个电商系统
```

### 详细触发

```
# Auto-Pilot 工作流指令
**任务背景**：开发一个电商系统，包含用户管理、商品管理、订单管理
**Pipeline**：pm-workflow-v2.0
**执行模式**：全自动执行
```

### pm-agent 执行

```
收到指令：开发电商系统

📋 需求理解：
✅ agent-registry 扫描: 12 个 Agents 可用
✅ task-dispatcher 分解: 18 个子任务
✅ 路由确定: backend-agent, frontend-agent, qa-agent
✅ PRD 已生成

🏗️ 架构设计：
✅ tech-stack-selector → Node.js + Express + PostgreSQL
✅ system-architect → 微服务架构
✅ senior-architect 评审通过

👥 Team 派发：
✅ 创建 Team: dev-20260505-001
✅ 派发 18 个任务到 3 个 Team

🚀 执行中：
⏳ frontend-team: 任务 3/6 完成
⏳ backend-team: 任务 4/6 完成  
⏳ qa-team: 等待开发完成...

📊 测试中：
⏳ UT: 85% 覆盖率
⏳ E2E: 执行中...

✅ 交付完成：电商系统 v1.0.0
```

---

## 更新日志

### v2.0 (2026-05-05)
- ✨ 完整企业级工作流配置
- ✨ 4 个核心阶段串联
- ✨ Agent 自动调度
- ✨ Skills 智能编排
- ✨ Team 并行协作
- ✨ 完整日志输出

### v1.0 (2026-05-05)
- 初始版本

---

*由 Ethan Auto-Pilot 生成 | 2026-05-05 | pm-workflow-v2.0*

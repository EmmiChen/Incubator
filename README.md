# AIProject - Agent 协作体系

> **更新时间**：2026-05-05
> **Skills 总数**：310+
> **Agents 总数**：12
> **角色目录**：12 个
> **系统组件**：skillsBot（Skills 管理与编排引擎）

本项目是一个完整的 **Agent 协作体系**，由 **pm-agent**（项目经理 Agent）统一管理 12 个专业 Agents，配合 **skillsBot** 提供 Skills 智能发现、编排与执行能力，为用户提供全方位的智能化开发和管理能力。

---

## 快速开始

### 1. 使用 Skills
```markdown
请使用 [Skill名称] 帮我...
例如：请使用 component-development 帮我创建一个 React 按钮组件
```

### 2. 使用 Agents
```markdown
请使用 [Agent名称] 帮我完成...
例如：请使用 frontend-agent 帮我开发一个登录页面
```

### 3. 复杂任务
```markdown
请使用 pm-agent 帮我规划一个电商系统项目
```

### 4. 使用 skillsBot（Skills 管理与编排）
```markdown
# CLI 方式
skillsbot discover "帮我创建一个 React 登录组件"
skillsbot run api-designer --params '{"resource": "user"}'
skillsbot orchestrate --file tasks.yaml

# API 方式
POST /api/v1/skills/discover?q=登录组件
POST /api/v1/skills/orchestrate
```

---

## 项目结构

```
AIProject/
├── README.md                    # 主索引文档
├── skillsbot/                  # Skills 管理与编排引擎
│   ├── src/                     # 核心源码
│   │   ├── core/                # 核心引擎（Registry/Discovery/Orchestrator/Executor）
│   │   ├── adapters/            # 执行适配器（Shell/Node/Python）
│   │   ├── api/                 # REST API 路由
│   │   ├── cli/                 # CLI 命令行
│   │   ├── storage/             # SQLite 数据库
│   │   └── analytics/           # 使用分析
│   ├── tests/                   # 测试
│   └── package.json             # 依赖配置
├── logs/                        # 执行日志
│   ├── INDEX.md                # 日志索引
│   ├── TEMPLATE.md             # 日志模板
│   └── *.md                     # 日志文件
├── AIPROJECT/                   # 项目孵化目录（已归档）
├── my-skills-portal/            # Skills 门户
└── skills/                      # Skills 核心目录
    ├── README.md                # Skills 总索引
    ├── frontend/                # 前端开发 (12 Skills + Agent)
    ├── backend/                 # 后端开发 (12 Skills + Agent)
    ├── architecture/            # 架构设计 (9 Skills + Agent)
    ├── devops/                  # 开发运维 (12 Skills + Agent)
    ├── ai-ml/                   # AI/机器学习 (12 Skills + Agent)
    ├── ai-optimization/         # AI系统优化 (9 Skills + Agent)
    ├── product-management/      # 产品设计与管理 (25 Skills + Agent)
    ├── ui-ux/                   # UI/UX设计 (6 Skills + Agent)
    ├── project-manager/         # 项目管理 (9 Skills + Agent)
    ├── marketing/               # 市场营销 (5 Skills + Agent)
    ├── testing/                 # 测试 (6 Skills + Agent)
    ├── productivity/            # 效率工具 (10 Skills + Agent)
    ├── other/                   # 其他未分类
    └── [Agent-name]/            # 各专业 Agent 目录
```

---

## 分类总览

| 分类 | Skills | Agent | 说明 |
|------|--------|-------|------|
| `frontend` | 12 | ✅ | 前端开发、UI框架、Web技术 |
| `backend` | 12 | ✅ | 服务器端开发、数据库、API |
| `architecture` | 9 | ✅ | 架构设计、技术方案 |
| `devops` | 12 | ✅ | 部署、CI/CD、容器化 |
| `ai-ml` | 12 | ✅ | 人工智能、机器学习、大模型 |
| `ai-optimization` | 9 | ✅ | AI系统优化、性能提升 |
| `product-management` | 25 | ✅ | 产品设计、项目管理、数据分析 |
| `ui-ux` | 6 | ✅ | UI/UX设计、交互原型、可访问性 |
| `project-manager` | 9 | ✅ | 项目规划、敏捷管理、干系人 |
| `marketing` | 5 | ✅ | 市场分析、营销活动、内容策略 |
| `testing` | 6 | ✅ | 测试用例、自动化、性能测试 |
| `productivity` | 10 | ✅ | 效率工具、自动化脚本 |

---

## Agents 索引

本项目包含 **12 个专业 Agents**，由 **pm-agent**（项目经理 Agent）统一管理和调度。

### Agent 总览

| Agent | 角色 | 管辖目录 | 整合 Skills | 状态 |
|-------|------|----------|-------------|------|
| **pm-agent** | 项目经理 | 全部 | 9 | ✅ |
| **frontend-agent** | 前端开发工程师 | frontend/ | 12 | ✅ |
| **backend-agent** | 后端开发工程师 | backend/ | 12 | ✅ |
| **architecture-agent** | 架构师 | architecture/ | 9 | ✅ |
| **devops-agent** | 运维工程师 | devops/ | 12 | ✅ |
| **ai-ml-agent** | AI/ML 工程师 | ai-ml/ | 12 | ✅ |
| **ai-optimization-agent** | AI 优化工程师 | ai-optimization/ | 9 | ✅ |
| **product-agent** | 产品经理 | product-management/ | 25 | ✅ |
| **productivity-agent** | 效率工程师 | productivity/ | 10 | ✅ |
| **ui-ux-agent** | UI/UX 设计师 | ui-ux/ | 6 | ✅ |
| **marketing-agent** | 市场营销专员 | marketing/ | 5 | ✅ |
| **qa-agent** | QA 工程师 | testing/ | 6 | ✅ |

### pm-agent 核心能力

pm-agent 是整个 Agent 体系的「总指挥」，具备以下能力：

| Skill | 职责 |
|-------|------|
| `agent-registry` | 自动扫描并维护所有 Agents 的元信息 |
| `task-dispatcher` | 分解复杂任务并智能路由到合适的 Agent |
| `result-aggregator` | 收集和汇总各 Agent 的执行结果 |
| `timeline-planner` | 项目时间规划、甘特图、关键路径 |
| `resource-allocator` | 人力/预算分配、冲突检测 |
| `stakeholder-manager` | 干系人分析、沟通计划 |
| `capacity-calculator` | 团队容量、燃尽图、velocity 预测 |
| `conflict-resolver` | 冲突分析、解决策略 |
| `retrospective-facilitator` | Sprint 回顾、改进计划 |

---

## Agent 协作架构

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              User                                         │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      pm-agent (总指挥)                                    │
│   ┌────────────────┬────────────────┬────────────────┐                  │
│   │agent-registry │task-dispatcher │result-aggregator│                  │
│   └────────────────┴────────────────┴────────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
           │
    ┌──────┼──────┬────────┬────────┬────────┬────────┐
    ▼      ▼      ▼        ▼        ▼        ▼        ▼
┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐
│ 产品域  ││ 开发域  ││ 开发域  ││ 智能域  ││ 质量域  ││ 运维域  ││ 市场域  │
├────────┤├────────┤├────────┤├────────┤├────────┤├────────┤├────────┤
│product ││frontend││ backend││  ai-ml ││   qa   ││ devops ││marketing│
│-agent  ││-agent  ││ -agent ││ -agent ││ -agent ││ -agent ││ -agent │
│        ││        ││        ││        ││        ││        ││        │
│ ui-ux  ││archite-││archite-││ai-opti-││ UT/IT/ ││        ││producti-│
│ -agent ││ cture  ││ cture  ││ mization││  E2E   ││        ││ vity   │
│        ││ -agent ││ -agent ││ -agent ││ 安全/   ││        ││-agent  │
│        ││        ││        ││        ││ 性能   ││        ││        │
└────────┴────────┴────────┴────────┴────────┴────────┴────────┘
                    │                          │                │
                    └──────────────────────────┴────────────────┘
                                             │
                                             ▼
                              ┌─────────────────────────┐
                              │   result-aggregator      │
                              │   （结果汇总反馈）        │
                              └─────────────────────────┘
```

### 域划分说明

| 域 | 主导 Agent | 职责 |
|----|-----------|------|
| 产品域 | product-agent | 需求分析、产品设计、用户体验 |
| 开发域 | frontend/backend-agent | 前端开发、后端开发 |
| 架构域 | architecture-agent | 技术选型、架构设计 |
| 智能域 | ai-ml-agent | AI/ML 模型开发与优化 |
| 质量域 | qa-agent | 测试、质量保障、安全 |
| 运维域 | devops-agent | 部署、监控、运维 |
| 市场域 | marketing-agent | 市场分析、营销推广 |

### Agent 协作流程

```
1. 用户请求 → pm-agent
2. agent-registry → 发现可用 Agents
3. task-dispatcher → 分解任务并路由
4. 并行分发 → 多个子 Agent 并行执行
5. result-aggregator → 收集汇总结果
6. pm-agent → 返回最终交付物
```

### 公司级完整协作流程（6 阶段闭环）

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         用户请求 → pm-agent                              │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段一：需求理解（product-agent 主导）                                     │
│ ├── market-analyzer: 市场分析                                           │
│ ├── competitor-analyzer: 竞品分析                                        │
│ ├── user-persona-builder: 用户画像                                      │
│ └── prd-generator: 生成 PRD                                             │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段二：架构设计（architecture-agent 主导）【关键前置阶段】                 │
│ ┌─────────────────────────────────────────────────────────────────────┐│
│ │ 2.1 技术选型（tech-stack-selector）                                  ││
│ │     - 框架对比、成本评估、风险分析                                     ││
│ ├─────────────────────────────────────────────────────────────────────┤│
│ │ 2.2 系统架构（system-architect）                                     ││
│ │     - C4 模型绘制、ADR 管理、安全性分析                               ││
│ │     - 可扩展性设计、权衡分析                                          ││
│ ├─────────────────────────────────────────────────────────────────────┤│
│ │ 2.3 数据库架构（database-architect）                                  ││
│ │     - 表结构设计、索引优化、分库分表                                   ││
│ ├─────────────────────────────────────────────────────────────────────┤│
│ │ 2.4 API 设计（api-designer）                                         ││
│ │     - RESTful/GraphQL、版本管理、OpenAPI 文档                         ││
│ ├─────────────────────────────────────────────────────────────────────┤│
│ │ 2.5 性能架构（performance-architect）                                 ││
│ │     - 缓存架构、异步处理、限流熔断                                     ││
│ ├─────────────────────────────────────────────────────────────────────┤│
│ │ 2.6 DevOps 架构（devops-architect）                                  ││
│ │     - CI/CD 流水线、容器化、监控告警                                   ││
│ └─────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段三：任务拆解（pm-agent 主导）                                         │
│ ├── task-dispatcher: 智能任务分解                                        │
│ ├── agent-registry: 发现可用 Agents                                      │
│ ├── resource-allocator: 资源分配                                        │
│ └── timeline-planner: 时间规划                                           │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
              ┌──────────┐    ┌──────────┐    ┌──────────┐
              │  前端域   │    │  后端域   │    │  架构域   │
              ├──────────┤    ├──────────┤    ├──────────┤
              │  UI/UX   │    │ Backend  │    │  DevOps  │
              └────┬─────┘    └────┬─────┘    └────┬─────┘
                   │               │               │
                   └───────────────┼───────────────┘
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段四：开发执行（frontend/backend/devops agents 并行）                    │
│ ├── 前端开发 → 单元测试 → E2E测试                                        │
│ ├── 后端开发 → 单元测试 → 集成测试                                        │
│ └── 架构实现 → 安全性检查                                                │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段五：测试整合（qa-agent 主导）                                         │
│ ├── 单元测试（UT）: 每个开发任务完成后执行                                 │
│ ├── 集成测试（IT）: 模块联调时执行                                        │
│ ├── E2E测试: 功能完成后执行                                              │
│ ├── 安全测试: 部署前执行                                                  │
│ └── 性能测试: 关键路径执行                                                │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 阶段六：部署发布（devops-agent 主导）                                     │
│ ├── CI/CD 流水线配置                                                     │
│ ├── 自动化部署                                                           │
│ └── 监控告警配置                                                         │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 最终交付（result-aggregator 汇总）                                       │
│ └── pm-agent → 返回完整交付物给用户                                       │
└─────────────────────────────────────────────────────────────────────────┘
```

### 架构设计流程详解

架构设计是**阶段二**的核心，是开发前的关键前置工作：

```
1. tech-stack-selector → 输出技术选型报告
           ↓
2. system-architect → 输出系统架构图（C4 模型）
           ↓
3. database-architect → 输出数据库设计方案
           ↓
4. api-designer → 输出 API 接口规范
           ↓
5. performance-architect → 输出性能架构方案
           ↓
6. devops-architect → 输出 DevOps 架构方案
           ↓
7. senior-architect → 汇总输出《架构设计文档》
```

**架构评审节点**：在输出架构设计文档前，必须经过 `senior-architect` 进行架构评审，确保：
- ✅ 架构满足当前需求
- ✅ 具备一定前瞻性和可扩展性
- ✅ 风险可控
- ✅ 成本合理

### Agent 路由配置

| 需求类型 | 主导 Agent | 协作 Agents | 测试策略 |
|----------|-----------|-------------|----------|
| 新产品开发 | product-agent | pm, architecture, frontend, backend, qa | UT + IT + E2E |
| 前端需求 | pm → frontend-agent | ui-ux, qa | UT + E2E |
| 后端需求 | pm → backend-agent | architecture, qa | UT + IT |
| 架构优化 | architecture-agent | pm, devops | 安全 + 性能 |
| 运维部署 | devops-agent | pm | 灰度 + 监控 |
| 竞品分析 | product-agent | marketing-agent | - |
| UI/UX 设计 | ui-ux-agent | product-agent | 可用性测试 |

### 协作示例

**场景**：帮我做一个电商系统

```markdown
用户：帮我做一个电商系统，需要分析竞品、设计架构、开发前端和后端

pm-agent：
1. product-agent → 市场分析 + PRD 生成
2. architecture-agent → 架构设计（按流程执行）：
   - tech-stack-selector → 技术选型
   - system-architect → 系统架构图
   - database-architect → 数据库设计
   - api-designer → API 接口规范
   - performance-architect → 性能方案
   - senior-architect → 架构评审 ✓
3. pm-agent → 任务拆解 + 资源分配
4. 并行开发：
   - frontend-agent → 前端开发
   - backend-agent → 后端开发
5. qa-agent → 单元测试 → 集成测试 → E2E测试
6. devops-agent → CI/CD 部署
7. result-aggregator → 汇总所有结果
8. 返回完整电商系统交付物
```

---

## 产品管理模块 (product-management)

**管辖 Agent**：product-agent

本模块包含 25 个专业 Skills，分为 6 大模块：

| # | 模块 | Skills | 说明 |
|---|------|--------|------|
| 1 | 产品战略 | 5 | 市场分析、竞品分析、路线图规划、需求池管理、优先级排序 |
| 2 | 用户洞察 | 4 | 用户画像、用户旅程地图、需求调研、反馈聚类 |
| 3 | 产品设计 | 4 | PRD生成器、功能规格说明书、信息架构、UX规范 |
| 4 | 项目执行 | 4 | Sprint规划、任务分解(WBS)、里程碑跟踪、风险管理 |
| 5 | 数据驱动 | 4 | 指标定义、数据埋点、漏斗分析、A/B测试设计 |
| 6 | 文档协作 | 4 | PRD模板、技术文档模板、会议纪要、变更日志 |

---

## 项目管理模块 (project-manager)

**管辖 Agent**：pm-agent（整合全部 12 个专业 Agents）

本模块包含 9 个核心 Skills，分为 2 大类：

### 项目管理基础 Skills

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 1 | timeline-planner | 时间线规划器 | 甘特图、关键路径、里程碑 |
| 2 | resource-allocator | 资源分配器 | 人力/设备/预算分配 |
| 3 | stakeholder-manager | 干系人管理器 | 干系人分析、沟通计划 |
| 4 | retrospective-facilitator | 回顾会议主持 | Sprint 回顾、改进计划 |
| 5 | capacity-calculator | 容量计算器 | 团队容量、燃尽图 |
| 6 | conflict-resolver | 冲突解决器 | 冲突分析、解决方案 |

### Agent 协作 Skills

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 7 | agent-registry | Agent 注册中心 | 自动扫描维护 Agents 元信息、智能路由 |
| 8 | task-dispatcher | 任务分发器 | 任务分解、Agent 路由、并行/串行分发 |
| 9 | result-aggregator | 结果聚合器 | 结果收集、状态追踪、报告汇总 |

---

## 架构设计模块 (architecture)

**管辖 Agent**：architecture-agent（整合 9 个架构 Skills）

本模块是**阶段二**的核心，在需求理解后、开发执行前，是确保系统「根基稳固」的关键阶段：

### 架构设计流程

```
PRD 输入 → tech-stack-selector → system-architect → database-architect
           ↓                              ↓                    ↓
       技术选型报告                  系统架构图(C4)        数据库设计
           ↓                              ↓                    ↓
        api-designer               performance-architect   devops-architect
           ↓                              ↓                    ↓
       API 接口规范                 性能架构方案          DevOps 架构
           ↓                              ↓                    ↓
           └──────────────────────────────┴──────────────────────┘
                                    ↓
                            senior-architect
                                    ↓
                        《架构设计文档》(ADR)
                                    ↓
                         【架构评审通过】✓
```

### 架构 Skills 清单

| # | Skill | 名称 | 职责 | 输出物 |
|---|-------|------|------|--------|
| 1 | tech-stack-selector | 技术选型 | 框架/语言/工具对比评估 | 《技术选型报告》 |
| 2 | system-architect | 系统架构师 | C4 模型、组件划分、安全设计 | 《系统架构图》 |
| 3 | database-architect | 数据库架构师 | 表结构、索引、分库分表 | 《数据库设计》 |
| 4 | api-designer | API 设计师 | RESTful/GraphQL、版本管理 | 《API 接口规范》 |
| 5 | performance-architect | 性能架构师 | 缓存、异步、限流熔断 | 《性能架构方案》 |
| 6 | devops-architect | DevOps 架构师 | CI/CD、容器化、监控告警 | 《DevOps 架构》 |
| 7 | data-architect | 数据架构师 | 数据建模、ETL、数据治理 | 《数据架构方案》 |
| 8 | senior-architect | 高级架构师 | 架构评审、模式评估、质量评估 | 《架构评审报告》 |
| 9 | project-analyzer | 项目分析器 | 代码库分析、架构理解 | 《项目分析报告》 |

### 架构评审检查清单

在进入开发阶段前，必须确认：

- [ ] 技术选型符合团队能力
- [ ] 系统架构满足功能需求
- [ ] 数据库设计支持数据增长
- [ ] API 规范统一且可扩展
- [ ] 性能方案合理可行
- [ ] DevOps 流程完善
- [ ] 安全风险可控
- [ ] 成本在预算范围内

---

## skillsBot（Skills 管理与编排引擎）

**系统类型**：Skills 管理与编排系统  
**核心能力**：智能发现、自动编排、统一执行

skillsBot 是 AIProject 的核心引擎，负责管理 310+ Skills 的发现、编排与执行，为 Agent 系统提供统一的 Skills 调用能力。

### 核心架构

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              skillsBot 架构                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                   │
│   │  CLI 接口    │    │  REST API   │    │  WebSocket  │   ← 接口层        │
│   └──────┬──────┘    └──────┬──────┘    └──────┬──────┘                   │
│          │                  │                  │                            │
│          └──────────────────┼──────────────────┘                            │
│                             ▼                                                  │
│   ┌─────────────────────────────────────────────────────────────────┐       │
│   │                     Orchestrator（编排层）                        │       │
│   │   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │       │
│   │   │  Discovery  │  │  Validator  │  │    DAG      │            │       │
│   │   │   Engine    │  │             │  │   Planner   │            │       │
│   │   └─────────────┘  └─────────────┘  └─────────────┘            │       │
│   └─────────────────────────────────────────────────────────────────┘       │
│                             │                                                  │
│   ┌─────────────────────────────────────────────────────────────────┐       │
│   │                     Executor（执行层）                            │       │
│   │   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │       │
│   │   │  Shell   │  │  Node.js │  │  Python  │  │   ...   │        │       │
│   │   │ Adapter  │  │  Adapter │  │  Adapter │  │ Adapter │        │       │
│   │   └──────────┘  └──────────┘  └──────────┘  └──────────┘        │       │
│   └─────────────────────────────────────────────────────────────────┘       │
│                             │                                                  │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                          │
│   │  Registry   │  │   SQLite    │  │   LRU      │       ← 存储层           │
│   │  (索引)     │  │  (持久化)   │  │  Cache     │                          │
│   └─────────────┘  └─────────────┘  └─────────────┘                          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 核心组件

| 组件 | 职责 | 说明 |
|------|------|------|
| **Registry** | Skills 注册中心 | 扫描目录、解析 TOML/MD、构建索引 |
| **Discovery Engine** | 发现引擎 | 关键词匹配、TF-IDF、分类推荐 |
| **Orchestrator** | 编排器 | DAG 构建、串行/并行执行、循环检测 |
| **Executor** | 执行引擎 | 适配器模式、参数验证、结果聚合 |
| **Analytics** | 使用分析 | 调用统计、趋势分析、报告生成 |

### API 端点

| 方法 | 端点 | 说明 |
|------|------|------|
| `GET` | `/api/v1/skills` | 获取 Skills 列表 |
| `GET` | `/api/v1/skills/discover` | 智能发现 Skills |
| `POST` | `/api/v1/skills/execute` | 执行单个 Skill |
| `POST` | `/api/v1/skills/orchestrate` | 编排执行多 Skills |
| `GET` | `/api/v1/analytics/usage` | 使用统计 |

### CLI 命令

```bash
# 安装
npm install -g @aiproject/skillsbot

# Skills 发现
skillsbot discover "帮我创建一个 React 登录组件"

# 列出 Skills
skillsbot list --category frontend
skillsbot list --tag api

# 执行 Skill
skillsbot run component-development --params '{"name": "LoginForm", "type": "form"}'

# 编排执行
skillsbot orchestrate --file tasks.yaml

# 查看统计
skillsbot stats --period week
```

### 统一响应格式

```json
{
  "code": 0,
  "data": { ... },
  "message": "success",
  "timestamp": 1746398400000
}
```

### 错误码规范

| 错误码 | 含义 |
|--------|------|
| 0 | 成功 |
| 1001 | Skill 不存在 |
| 1002 | 参数验证失败 |
| 1003 | 执行超时 |
| 1004 | 执行失败 |
| 2001 | 编排死循环检测 |
| 2002 | 依赖缺失 |
| 3001 | 系统内部错误 |

### 与 Agent 协作

skillsBot 作为底层引擎，为所有 Agents 提供 Skills 调用能力：

```
pm-agent ──调用──→ skillsBot ──执行──→ 310+ Skills
     │                              │
     └── task-dispatcher            ├── frontend skills
     └── result-aggregator          ├── backend skills
                                   ├── architecture skills
                                   └── ...
```

---

## 测试模块 (testing)

**管辖 Agent**：qa-agent

本模块是公司级协作流程中不可或缺的「质量守门员」，与其他域深度协作：

### 测试类型与触发策略

| 测试类型 | 缩写 | 触发时机 | 执行者 | 覆盖率要求 |
|---------|------|----------|--------|-----------|
| 单元测试 | UT | 每个开发任务完成后 | 开发 Agent（内嵌） | ≥ 80% |
| 集成测试 | IT | 模块联调前 | qa-agent | ≥ 60% |
| 端到端测试 | E2E | 功能开发完成 | qa-agent | 关键路径 100% |
| 安全测试 | Sec | 部署前 | qa-agent | OWASP Top 10 |
| 性能测试 | Perf | 关键路径 | qa-agent | SLA 定义 |

### 测试与其他域的协作

```
开发域 ──UT──→ qa-agent（结果汇总）
                │
                ├─IT─→ 集成验证
                │
                ├─E2E─→ 功能验证
                │
                ├─安全扫描─→ 安全报告
                │
                └─性能测试─→ 性能报告
                        │
                        ▼
                   pm-agent（决策）
```

### 测试 Skills 清单

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 1 | unit-test-generator | 单元测试生成器 | 自动生成单元测试用例 |
| 2 | integration-test-designer | 集成测试设计器 | 接口联调测试方案 |
| 3 | e2e-test-orchestrator | E2E 测试编排器 | 端到端测试脚本 |
| 4 | security-scanner | 安全扫描器 | OWASP 漏洞扫描 |
| 5 | performance-tester | 性能测试器 | 负载/压力测试 |
| 6 | test-report-aggregator | 测试报告聚合器 | 汇总分析测试结果 |

---

## 添加新 Skill

1. 创建目录 `skills/xx-skill-name/`
2. 添加 `SKILL.md`（核心文档）
3. 添加 `skill.toml`（元数据）
4. 添加 `references/` 目录（模板和案例）
5. 更新 `skills/README.md`
6. 更新本 README.md
7. **skillsBot 会自动扫描并索引新 Skill**（无需手动注册）

## 添加新 Agent

1. 创建目录 `skills/{role}-agent/`
2. 添加 `SKILL.md`（Agent 说明）
3. 添加 `skill.toml`（Agent 元数据 + integrated_skills）
4. 添加 `managed_by = "pm-agent"` 到 skill.toml
5. 更新 `pm-agent` 的整合列表
6. 更新 `skills/README.md`
7. 更新本 README.md
8. **Agent 会被 pm-agent 的 agent-registry 自动发现**

## skillsBot 配置

如需自定义 skillsBot 行为，可创建 `skillsbot.config.json`：

```json
{
  "skillsRoot": "./skills",
  "adapterPool": ["shell", "node", "python"],
  "maxConcurrency": 5,
  "cacheTTL": 3600,
  "analytics": {
    "enabled": true,
    "storage": "sqlite"
  },
  "discovery": {
    "strategy": "hybrid",
    "minScore": 30
  }
}
```

1. 创建目录 `skills/{role}-agent/`
2. 添加 `SKILL.md`（Agent 说明）
3. 添加 `skill.toml`（Agent 元数据 + integrated_skills）
4. 添加 `managed_by = "pm-agent"` 到 skill.toml
5. 更新 `pm-agent` 的整合列表
6. 更新 `skills/README.md`
7. 更新本 README.md

---

## 详细文档

- [Skills 总索引](skills/README.md)
- [skillsBot 模块](skillsbot/README.md) ← Skills 管理与编排引擎
- [产品管理模块](skills/product-management/README.md)
- [项目管理模块](skills/project-manager/README.md)
- [前端开发模块](skills/frontend/README.md)
- [后端开发模块](skills/backend/README.md)
- [架构设计模块](skills/architecture/README.md)
- [开发运维模块](skills/devops/README.md)
- [AI/ML 模块](skills/ai-ml/README.md)
- [AI 优化模块](skills/ai-optimization/README.md)
- [UI/UX 模块](skills/ui-ux/README.md)
- [测试模块](skills/testing/README.md)
- [效率工具模块](skills/productivity/README.md)
- [市场营销模块](skills/marketing/README.md)

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05 | v2.1 公司级协作流程 + skillsBot*

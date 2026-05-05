# AIProject Skills 目录

本目录用于存放和整理各类可复用的 Skills，按照功能进行分类。

> **更新日期**：2026-05-05
> **Skills 总数**：460+
> **Agents 总数**：12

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

---

## 目录结构

```
skills/
├── frontend/               # 前端开发 (48 Skills + Agent)
├── backend/                # 后端开发 (20 Skills + Agent)
├── architecture/           # 架构设计 (12 Skills + Agent)
├── devops/                 # 开发运维 (20 Skills + Agent)
├── ai-ml/                  # AI/机器学习 (20 Skills + Agent)
├── ai-optimization/        # AI系统优化 (9 Skills + Agent)
├── product-management/      # 产品设计与管理 (35 Skills + Agent)
├── ui-ux/                  # UI/UX设计 (15 Skills + Agent)
├── project-manager/         # 项目管理 (15 Skills + Agent)
├── marketing/              # 市场营销 (12 Skills + Agent)
├── testing/                # 测试 (14 Skills + Agent)
├── productivity/           # 效率工具 (20 Skills + Agent)
└── other/                  # 其他未分类
```

---

## 分类总览

| 分类 | Skills | Agent | 说明 |
|------|--------|-------|------|
| `frontend` | 48 | ✅ | 前端开发、UI框架、Web技术 |
| `backend` | 20 | ✅ | 服务器端开发、数据库、API |
| `architecture` | 12 | ✅ | 架构设计、技术方案 |
| `devops` | 20 | ✅ | 部署、CI/CD、容器化 |
| `ai-ml` | 20 | ✅ | 人工智能、机器学习、大模型 |
| `ai-optimization` | 9 | ✅ | AI系统优化、性能提升 |
| `product-management` | 35 | ✅ | 产品设计、项目管理、数据分析 |
| `ui-ux` | 15 | ✅ | UI/UX设计、交互原型、可访问性 |
| `project-manager` | 15 | ✅ | 项目规划、敏捷管理、干系人 |
| `marketing` | 12 | ✅ | 市场分析、营销活动、内容策略 |
| `testing` | 14 | ✅ | 测试用例、自动化、性能测试 |
| `productivity` | 20 | ✅ | 效率工具、自动化脚本 |

---

## Agents 索引

本目录包含 **12 个专业 Agents**，由 **pm-agent**（项目经理 Agent）统一管理和调度。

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

### Agent 协作架构

```
┌─────────────────────────────────────────────────────────────┐
│                        User                                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 pm-agent (项目经理)                          │
│  ┌──────────────┬──────────────┬──────────────┐            │
│  │agent-registry│task-dispatcher│result-aggregator│        │
│  └──────────────┴──────────────┴──────────────┘            │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│  开发域 Agents │   │  智能域 Agents │   │  业务域 Agents │
├───────────────┤   ├───────────────┤   ├───────────────┤
│frontend-agent│   │  ai-ml-agent  │   │product-agent  │
│backend-agent │   │ai-optimization│   │  ui-ux-agent  │
│architecture  │   │              │   │marketing-agent│
│ devops-agent │   │              │   │  qa-agent     │
│              │   │              │   │productivity   │
└───────────────┘   └───────────────┘   └───────────────┘
```

### Agent 协作流程

```
1. 用户请求 → pm-agent
2. agent-registry → 发现可用 Agents
3. task-dispatcher → 分解任务并路由
4. 并行分发 → 多个子 Agent 并行执行
5. result-aggregator → 收集汇总结果
6. pm-agent → 返回最终交付物
```

### 协作示例

**场景**：帮我做一个电商系统

```markdown
用户：帮我做一个电商系统，需要分析竞品、设计架构、开发前端和后端

pm-agent：
1. agent-registry → 发现可用 Agents
2. task-dispatcher → 分解任务：
   - T1 → marketing-agent: 竞品分析
   - T2 → architecture-agent: 系统架构设计
   - T3 → frontend-agent: 前端开发
   - T4 → backend-agent: 后端开发
3. 并行执行 T3 + T4（依赖 T2 的架构设计）
4. result-aggregator → 汇总所有结果
5. 返回完整电商系统交付物
```

---

## 添加新 Skill

1. 创建目录 `xx-skill-name/`
2. 添加 `SKILL.md`（核心文档）
3. 添加 `skill.toml`（元数据）
4. 添加 `references/` 目录（模板和案例）
5. 更新本 README.md

## 添加新 Agent

1. 创建目录 `{role}-agent/`
2. 添加 `SKILL.md`（Agent 说明）
3. 添加 `skill.toml`（Agent 元数据 + integrated_skills）
4. 添加 `managed_by = "pm-agent"` 到 skill.toml
5. 更新 `pm-agent` 的整合列表
6. 更新本 README.md

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05*

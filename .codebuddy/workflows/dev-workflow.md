# Dev Workflow v3.1 - Agent 协同开发工作流

> **版本**：v3.1
> **更新时间**：2026-05-05
> **核心优化**：补充完整日志输出格式，包含各步骤、Team 成员、pm-agent 汇总日志

---

## 概述

这是一个**智能 Agent 协同**开发工作流，充分利用 pm-agent 的任务派发能力和 12 个专业 Agents 的并行处理能力。

### 核心能力

| 能力 | 说明 |
|------|------|
| **Task Dispatcher** | 智能分解任务并路由到合适的 Agent |
| **Team 模式** | 并行派发多个子任务 |
| **Agent 协同** | 前端/后端/架构/测试 并行开发 |
| **Skills 编排** | 按需调用专业 Skills |
| **Result Aggregator** | 收集汇总所有执行结果 |

---

## Pipeline 配置

```yaml
name: dev-workflow-v3
version: "3.0"
mode: agent-collaborative  # 核心模式变化
```

### 触发方式

```
# 方式一：直接指令（推荐）
请使用 pm-agent 帮我开发 xxx 功能

# 方式二：完整流程触发
# Auto-Pilot 工作流指令
**任务背景**：[任务描述]
**Pipeline**：开发工作流（`dev-workflow-v3`）
**总步数**：5 步
**执行模式**：Agent 协同
```

---

## Agent 协作架构

```
┌─────────────────────────────────────────────────────────────────┐
│                         用户指令                                  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    pm-agent (任务派发中心)                        │
│   ┌──────────────┬───────────────┬────────────────┐            │
│   │agent-registry│task-dispatcher│result-aggregator│            │
│   └──────────────┴───────────────┴────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
           │
    ┌──────┼──────┬────────┬────────┐
    ▼      ▼      ▼        ▼        ▼
┌───────┐┌───────┐┌────────┐┌──────┐┌──────┐
│前端域  ││后端域  ││架构域   ││质量域 ││运维域 │
│Team模式││Team模式││Team模式││Team  ││Team  │
└───────┘└───────┘└────────┘�──────┘�──────┘
    │        │        │        │        │
    └────────┴────────┼────────┴────────┘
                       │
                       ▼
           ┌─────────────────────┐
           │  result-aggregator   │
           │     结果汇总反馈      │
           └─────────────────────┘
```

---

## 流程步骤（5 步）

### 步骤 0：Agent 扫描（自动执行）

**目标**：扫描可用 Agents，建立任务派发基础

**自动执行**：
```typescript
// 使用 agent-registry skill
1. 扫描 skills/ 目录下所有 Agents
2. 读取各 Agent 的 SKILL.md 获取能力描述
3. 构建可用 Agent 能力矩阵
4. 输出：{ agent: string, skills: string[], status: 'idle'|'busy' }[]
```

**输出格式**：
```
✅ 已扫描 12 个专业 Agents
✅ 可用 Agents: pm, frontend, backend, architecture, devops, ai-ml, qa, ...
✅ 当前状态: 全部空闲
```

---

### 步骤 1：需求理解 + Agent 路由

**目标**：解析需求，确定主导 Agent 和协作 Agents

**Skill 调用**：
| Skill | 调用时机 | 用途 |
|-------|----------|------|
| `task-dispatcher` | 始终调用 | 分解任务并确定路由 |
| `market-analyzer` | 产品需求 | 市场分析 |
| `user-persona-builder` | 产品需求 | 用户画像 |

**决策树**：

```
需求类型判断 ──────────────────────────────────────┐
                                                    │
├─ 新产品/功能开发 ─→ product-agent 主导            │
│                      └→ frontend + backend 并行   │
│                                                    │
├─ 前端需求 ──────→ frontend-agent 主导            │
│                      └→ ui-ux-agent 协作         │
│                                                    │
├─ 后端需求 ──────→ backend-agent 主导             │
│                      └→ architecture-agent 协作  │
│                                                    │
├─ 架构优化 ──────→ architecture-agent 主导         │
│                      └→ devops-agent 协作        │
│                                                    │
├─ 性能优化 ──────→ ai-optimization-agent 主导     │
│                      └→ architecture-agent 协作   │
│                                                    │
└─ 测试/Bug ──────→ qa-agent 主导                  │
                       └→ 对应领域 Agent 协作
```

**输出**：结构化需求文档 + Agent 路由表

**日志输出格式**：
```
[2026-05-05 04:00:01] [步骤1] 需求理解 + Agent 路由 开始
[2026-05-05 04:00:01] [步骤1] 解析用户需求: "开发用户管理模块..."
[2026-05-05 04:00:02] [步骤1] 需求类型识别: 后端API + 前端页面 + 测试
[2026-05-05 04:00:03] [步骤1] 调用 skill: task-dispatcher
[2026-05-05 04:00:05] [步骤1] 任务分解完成:
[2026-05-05 04:00:05] [步骤1]   ├─ 子任务1: 用户注册 API
[2026-05-05 04:00:05] [步骤1]   ├─ 子任务2: 用户登录 API
[2026-05-05 04:00:05] [步骤1]   ├─ 子任务3: 个人信息页面
[2026-05-05 04:00:05] [步骤1]   └─ 子任务4: 用户模块测试
[2026-05-05 04:00:06] [步骤1] Agent 路由确定:
[2026-05-05 04:00:06] [步骤1]   ├─ backend-agent → 子任务1,2
[2026-05-05 04:00:06] [步骤1]   ├─ frontend-agent → 子任务3
[2026-05-05 04:00:06] [步骤1]   └─ qa-agent → 子任务4
[2026-05-05 04:00:07] [步骤1] 生成需求文档: user-management-prd.md
[2026-05-05 04:00:07] [步骤1] ✅ 需求理解完成
```

---

### 步骤 2：架构设计（关键前置）

**目标**：输出技术方案设计文档

**仅当需求涉及新技术/架构时执行**

**Skill 调用**：
| Skill | 顺序 | 产出 |
|-------|------|------|
| `tech-stack-selector` | 1 | 技术选型报告 |
| `system-architect` | 2 | C4 架构图 |
| `database-architect` | 3 | 数据库设计方案 |
| `api-designer` | 4 | API 接口规范 |
| `performance-architect` | 5 | 性能架构方案 |
| `devops-architect` | 6 | DevOps 架构方案 |

**并行策略**：
```
tech-stack-selector ─────────────────┐
                                     │
system-architect ────────────────────┼─→ 并行执行
database-architect ─────────────────┤
api-designer ───────────────────────┘
```

**架构评审**：使用 `senior-architect` 进行评审
- ✅ 架构满足需求
- ✅ 具备扩展性
- ✅ 风险可控
- ✅ 成本合理

**日志输出格式**：
```
[2026-05-05 04:00:10] [步骤2] 架构设计 开始
[2026-05-05 04:00:10] [步骤2] 检测到新技术栈: 需要 API 设计
[2026-05-05 04:00:11] [步骤2] 调用 skill: tech-stack-selector
[2026-05-05 04:00:15] [步骤2] 技术选型完成: Node.js + Express + PostgreSQL
[2026-05-05 04:00:16] [步骤2] 调用并行 skills:
[2026-05-05 04:00:16] [步骤2]   ├─ system-architect
[2026-05-05 04:00:16] [步骤2]   ├─ database-architect
[2026-05-05 04:00:16] [步骤2]   └─ api-designer
[2026-05-05 04:00:20] [步骤2] 并行执行完成:
[2026-05-05 04:00:20] [步骤2]   ├─ ✅ 系统架构图已生成: system-architecture.md
[2026-05-05 04:00:20] [步骤2]   ├─ ✅ 数据库设计已生成: database-schema.md
[2026-05-05 04:00:20] [步骤2]   └─ ✅ API 规范已生成: api-spec.yaml
[2026-05-05 04:00:21] [步骤2] 调用 skill: senior-architect (架构评审)
[2026-05-05 04:00:25] [步骤2] 架构评审结果:
[2026-05-05 04:00:25] [步骤2]   ├─ ✅ 架构满足需求
[2026-05-05 04:00:25] [步骤2]   ├─ ✅ 具备扩展性
[2026-05-05 04:00:25] [步骤2]   ├─ ✅ 风险可控
[2026-05-05 04:00:25] [步骤2]   └─ ✅ 成本合理
[2026-05-05 04:00:26] [步骤2] 生成架构文档: architecture-design.md
[2026-05-05 04:00:26] [步骤2] ✅ 架构设计完成
```

---

### 步骤 3：任务拆解 + Team 派发

**目标**：拆解任务，使用 Team 模式并行执行

**Skill 调用**：
| Skill | 调用时机 | 用途 |
|-------|----------|------|
| `task-dispatcher` | 始终调用 | 任务分解 |
| `resource-allocator` | 资源敏感任务 | 资源分配 |
| `timeline-planner` | 大型项目 | 时间规划 |

**Team 模式派发**：

```typescript
// 使用 task 工具的 Team 模式
team_create(team_name: "dev-{timestamp}")
│
├─ 前端 Team
│  ├─ frontend-dev-1: 页面组件开发
│  ├─ frontend-dev-2: 状态管理
│  └─ ui-ux-dev: UI 优化
│
├─ 后端 Team
│  ├─ backend-dev-1: API 开发
│  ├─ backend-dev-2: 数据库开发
│  └─ architecture-dev: 架构实现
│
└─ 测试 Team
   ├─ ut-dev: 单元测试
   └─ e2e-dev: E2E 测试
```

**派发示例**：
```typescript
// 并行派发多个任务
task(name: "frontend-dev", team_name: "dev-001", prompt: "开发登录页面...")
task(name: "backend-dev", team_name: "dev-001", prompt: "开发登录 API...")
task(name: "test-dev", team_name: "dev-001", prompt: "编写登录功能测试...")

// 使用 send_message 进行团队协作
send_message(type: "broadcast", content: "登录功能需求文档已确认...")
```

**输出**：任务清单 + Team 状态

**日志输出格式**：
```
[2026-05-05 04:00:30] [步骤3] 任务拆解 + Team 派发 开始
[2026-05-05 04:00:31] [步骤3] 调用 skill: task-dispatcher
[2026-05-05 04:00:32] [步骤3] 任务拆解结果:
[2026-05-05 04:00:32] [步骤3]   ├─ [T01] 用户注册 API - 预计 2h - backend-agent
[2026-05-05 04:00:32] [步骤3]   ├─ [T02] 用户登录 API - 预计 2h - backend-agent
[2026-05-05 04:00:32] [步骤3]   ├─ [T03] Token 刷新机制 - 预计 1h - backend-agent
[2026-05-05 04:00:32] [步骤3]   ├─ [T04] 个人信息页面 - 预计 3h - frontend-agent
[2026-05-05 04:00:32] [步骤3]   ├─ [T05] 注册登录页面 - 预计 2h - frontend-agent
[2026-05-05 04:00:32] [步骤3]   └─ [T06] 用户模块测试 - 预计 2h - qa-agent
[2026-05-05 04:00:33] [步骤3] 调用 skill: resource-allocator
[2026-05-05 04:00:34] [步骤3] 资源分配完成:
[2026-05-05 04:00:34] [步骤3]   ├─ backend-dev-1: T01, T02
[2026-05-05 04:00:34] [步骤3]   ├─ backend-dev-2: T03
[2026-05-05 04:00:34] [步骤3]   ├─ frontend-dev-1: T04, T05
[2026-05-05 04:00:34] [步骤3]   └─ qa-dev-1: T06
[2026-05-05 04:00:35] [步骤3] 创建 Team: dev-user-001
[2026-05-05 04:00:36] [步骤3] Team 结构:
[2026-05-05 04:00:36] [步骤3]   ├─ 🏗️ backend-team
[2026-05-05 04:00:36] [步骤3]   │   ├─ backend-dev-1 (在线)
[2026-05-05 04:00:36] [步骤3]   │   └─ backend-dev-2 (在线)
[2026-05-05 04:00:36] [步骤3]   ├─ 🎨 frontend-team
[2026-05-05 04:00:36] [步骤3]   │   └─ frontend-dev-1 (在线)
[2026-05-05 04:00:36] [步骤3]   └─ 🧪 qa-team
[2026-05-05 04:00:36] [步骤3]       └─ qa-dev-1 (在线)
[2026-05-05 04:00:37] [步骤3] 广播消息: "用户管理模块开发开始，请查阅架构文档"
[2026-05-05 04:00:37] [步骤3] ✅ Team 派发完成，5 个子任务已派发
```

---

### 步骤 4：执行实现 + 结果汇总

**目标**：执行代码，同步汇总结果

**Skill 调用**：
| Skill | 调用时机 | 用途 |
|-------|----------|------|
| `result-aggregator` | 持续调用 | 收集子任务结果 |
| `code-review` | 代码完成后 | 代码审查 |
| `self-improvement` | 出错时 | 自我反思改进 |

**执行流程**：
```
各 Team 并行执行 ──────────────────────────────┐
                                                │
├─ 前端 Team 执行                                │
│   └─ 定期发送进度 → pm-agent                  │
│                                                │
├─ 后端 Team 执行                                │
│   └─ 定期发送进度 → pm-agent                  │
│                                                │
└─ 测试 Team 执行                                │
    └─ 定期发送进度 → pm-agent                   │
                    │                            │
                    ▼                            │
          ┌─────────────────┐                   │
          │result-aggregator│                   │
          │  汇总所有结果    │                   │
          └─────────────────┘                   │
                    │                            │
                    ▼                            │
          ┌─────────────────┐                   │
          │   合并报告       │                   │
          └─────────────────┘                   │
```

**质量门禁**：
- [ ] TypeScript 类型检查通过
- [ ] `npm run build` 构建成功
- [ ] 单元测试通过率 ≥ 80%
- [ ] E2E 测试通过率 100%
- [ ] 无安全漏洞

**日志输出格式**：
```
[2026-05-05 04:00:40] [步骤4] 执行实现 + 结果汇总 开始
[2026-05-05 04:00:41] [步骤4] 各 Team 开始并行执行
[2026-05-05 04:00:41] [步骤4] 📤 派发任务到 Team members:
[2026-05-05 04:00:41] [步骤4]   ├─ → backend-dev-1: T01 用户注册API
[2026-05-05 04:00:41] [步骤4]   ├─ → backend-dev-1: T02 用户登录API
[2026-05-05 04:00:41] [步骤4]   ├─ → backend-dev-2: T03 Token刷新
[2026-05-05 04:00:41] [步骤4]   ├─ → frontend-dev-1: T04 个人信息页
[2026-05-05 04:00:41] [步骤4]   ├─ → frontend-dev-1: T05 注册登录页
[2026-05-05 04:00:41] [步骤4]   └─ → qa-dev-1: T06 用户模块测试
[2026-05-05 04:05:00] [步骤4] backend-dev-1 进度: T01 完成 50%
[2026-05-05 04:05:01] [步骤4] frontend-dev-1 进度: T04 完成 30%
[2026-05-05 04:10:00] [步骤4] backend-dev-1 进度: T01 完成 100% ✅
[2026-05-05 04:10:01] [步骤4] backend-dev-1 进度: T02 完成 50%
[2026-05-05 04:10:02] [步骤4] frontend-dev-1 进度: T04 完成 60%
[2026-05-05 04:15:00] [步骤4] backend-dev-1 进度: T02 完成 100% ✅
[2026-05-05 04:15:01] [步骤4] backend-dev-2 进度: T03 完成 100% ✅
[2026-05-05 04:20:00] [步骤4] frontend-dev-1 进度: T04 完成 100% ✅
[2026-05-05 04:20:01] [步骤4] frontend-dev-1 进度: T05 完成 50%
[2026-05-05 04:25:00] [步骤4] frontend-dev-1 进度: T05 完成 100% ✅
[2026-05-05 04:25:01] [步骤4] qa-dev-1 进度: T06 完成 30%
[2026-05-05 04:30:00] [步骤4] qa-dev-1 进度: T06 完成 60%
[2026-05-05 04:35:00] [步骤4] qa-dev-1 进度: T06 完成 100% ✅
[2026-05-05 04:35:01] [步骤4] 📥 result-aggregator 收集结果:
[2026-05-05 04:35:02] [步骤4]   ├─ ✅ T01: 用户注册 API - backend/api/user/register.ts
[2026-05-05 04:35:02] [步骤4]   ├─ ✅ T02: 用户登录 API - backend/api/user/login.ts
[2026-05-05 04:35:02] [步骤4]   ├─ ✅ T03: Token 刷新 - backend/middleware/auth.ts
[2026-05-05 04:35:02] [步骤4]   ├─ ✅ T04: 个人信息页 - frontend/pages/profile.vue
[2026-05-05 04:35:02] [步骤4]   ├─ ✅ T05: 注册登录页 - frontend/pages/auth.vue
[2026-05-05 04:35:02] [步骤4]   └─ ✅ T06: 测试用例 - tests/user/*.test.ts
[2026-05-05 04:35:03] [步骤4] 调用 skill: code-review
[2026-05-05 04:35:10] [步骤4] 代码审查完成:
[2026-05-05 04:35:10] [步骤4]   ├─ ✅ TypeScript 类型检查通过
[2026-05-05 04:35:10] [步骤4]   ├─ ✅ 单元测试覆盖率: 85%
[2026-05-05 04:35:10] [步骤4]   ├─ ✅ 代码规范检查通过
[2026-05-05 04:35:10] [步骤4]   └─ ⚠️ 发现 2 个 minor 问题 (已自动修复)
[2026-05-05 04:35:11] [步骤4] ✅ 执行实现完成
```

---

### 步骤 5：测试 + 部署

**目标**：完成测试，输出最终交付物

**Skill 调用**：
| Skill | 调用时机 | 用途 |
|-------|----------|------|
| `unit-test-generator` | 开发完成后 | 生成单元测试 |
| `e2e-test-designer` | 功能完成后 | 设计 E2E 测试 |
| `security-scanner` | 部署前 | 安全扫描 |
| `performance-tester` | 关键路径 | 性能测试 |

**测试流程**：
```
单元测试 (UT) ──→ 集成测试 (IT) ──→ E2E 测试 ──→ 安全测试 ──→ 性能测试
     │               │                │              │             │
     └───────────────┴────────────────┴──────────────┴─────────────┘
                                    │
                                    ▼
                              部署发布
```

**日志输出格式**：
```
[2026-05-05 04:35:15] [步骤5] 测试 + 部署 开始
[2026-05-05 04:35:16] [步骤5] 调用 skill: unit-test-generator
[2026-05-05 04:35:20] [步骤5] 🧪 执行单元测试 (UT):
[2026-05-05 04:35:20] [步骤5]   ├─ backend/api/user/register.test.ts ... ✅ PASS (12/12)
[2026-05-05 04:35:20] [步骤5]   ├─ backend/api/user/login.test.ts ... ✅ PASS (10/10)
[2026-05-05 04:35:20] [步骤5]   ├─ backend/middleware/auth.test.ts ... ✅ PASS (8/8)
[2026-05-05 04:35:20] [步骤5]   └─ frontend/pages/profile.test.ts ... ✅ PASS (15/15)
[2026-05-05 04:35:25] [步骤5] 📊 UT 结果: 45 tests, 0 failures, 85% 覆盖率
[2026-05-05 04:35:26] [步骤5] 调用 skill: e2e-test-designer
[2026-05-05 04:35:30] [步骤5] 🎯 执行 E2E 测试:
[2026-05-05 04:35:30] [步骤5]   ├─ 用户注册流程 ... ✅ PASS
[2026-05-05 04:35:30] [步骤5]   ├─ 用户登录流程 ... ✅ PASS
[2026-05-05 04:35:30] [步骤5]   ├─ Token 刷新流程 ... ✅ PASS
[2026-05-05 04:35:30] [步骤5]   └─ 个人信息修改流程 ... ✅ PASS
[2026-05-05 04:35:35] [步骤5] 📊 E2E 结果: 4 scenarios, 0 failures
[2026-05-05 04:35:36] [步骤5] 调用 skill: security-scanner
[2026-05-05 04:35:40] [步骤5] 🔒 执行安全扫描:
[2026-05-05 04:35:40] [步骤5]   ├─ SQL 注入检测 ... ✅ PASS
[2026-05-05 04:35:40] [步骤5]   ├─ XSS 漏洞检测 ... ✅ PASS
[2026-05-05 04:35:40] [步骤5]   ├─ CSRF 防护检测 ... ✅ PASS
[2026-05-05 04:35:40] [步骤5]   └─ 敏感信息泄露检测 ... ✅ PASS
[2026-05-05 04:35:45] [步骤5] 📊 安全扫描结果: 0 vulnerabilities
[2026-05-05 04:35:46] [步骤5] 调用 skill: performance-tester
[2026-05-05 04:35:50] [步骤5] ⚡ 执行性能测试:
[2026-05-05 04:35:50] [步骤5]   ├─ 登录 API 响应时间: 45ms ✅ (< 100ms)
[2026-05-05 04:35:50] [步骤5]   ├─ 注册 API 响应时间: 52ms ✅ (< 100ms)
[2026-05-05 04:35:50] [步骤5]   ├─ 页面加载时间: 1.2s ✅ (< 2s)
[2026-05-05 04:35:50] [步骤5]   └─ 并发处理能力: 500 RPS ✅ (> 200 RPS)
[2026-05-05 04:35:55] [步骤5] 🚀 部署到测试环境
[2026-05-05 04:36:00] [步骤5]   └─ 容器构建完成
[2026-05-05 04:36:05] [步骤5]   └─ 部署到 k8s-test-cluster
[2026-05-05 04:36:10] [步骤5]   └─ 健康检查通过
[2026-05-05 04:36:15] [步骤5] 🌐 测试环境访问: https://test.user-management.example.com
[2026-05-05 04:36:16] [步骤5] ✅ 测试 + 部署完成
```

---

## Skill 调用指南

### 按需求类型

| 需求类型 | 主导 Skill | 协作 Skills |
|----------|-----------|-------------|
| 产品需求 | `prd-generator` | `market-analyzer`, `user-persona-builder` |
| 架构设计 | `system-architect` | `database-architect`, `api-designer` |
| 前端开发 | `component-development` | `code-review`, `performance-optimization` |
| 后端开发 | `api-design-patterns` | `database-optimization`, `security-audit` |
| 测试 | `test-case-generator` | `automation-framework`, `performance-tester` |
| 运维 | `cicd-pipeline` | `containerization`, `monitoring-setup` |

### 按执行阶段

| 阶段 | 必须 Skills | 可选 Skills |
|------|------------|-------------|
| 需求理解 | `task-dispatcher` | `market-analyzer`, `user-persona-builder` |
| 架构设计 | `tech-stack-selector`, `system-architect` | `database-architect`, `api-designer` |
| 任务拆解 | `task-dispatcher`, `resource-allocator` | `timeline-planner` |
| 开发执行 | `code-review` | `self-improvement`, `self-criticism` |
| 测试 | `unit-test-generator`, `e2e-test-designer` | `security-scanner`, `performance-tester` |
| 部署 | `cicd-pipeline` | `monitoring-setup` |

---

## Agent 路由表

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

## 代码自检清单

### 开发前
- [ ] 需求文档已确认
- [ ] 技术方案已评审
- [ ] Agent 路由已确定
- [ ] Team 已创建

### 开发中
- [ ] 代码符合规范
- [ ] 单元测试覆盖 ≥ 80%
- [ ] 无 console.log 遗留
- [ ] 无硬编码密钥
- [ ] 错误处理完善

### 开发后
- [ ] TypeScript 类型检查通过
- [ ] 构建成功
- [ ] E2E 测试通过
- [ ] 安全扫描通过
- [ ] 文档已更新

---

## 协作示例

### 场景：开发一个用户管理模块

```
用户：请使用 pm-agent 帮我开发用户管理模块，包括注册、登录、个人中心

pm-agent 执行：

[04:00:00] 步骤 0：Agent 扫描
✅ 扫描完成：frontend-agent, backend-agent, qa-agent 可用

[04:00:05] 步骤 1：需求理解 + 路由
📋 识别：后端 API + 前端页面 + 测试
🎯 路由：backend-agent (API) + frontend-agent (UI) + qa-agent (测试)
   └─ 任务分解完成: 6 个子任务

[04:00:10] 步骤 2：架构设计
📐 调用 api-designer → 输出 API 规范
📐 调用 database-architect → 输出用户表设计
✅ 架构评审通过

[04:00:15] 步骤 3：Team 派发
🏗️ 创建 Team "dev-user-001"
   ├─ backend-dev: 开发用户 API (T01, T02)
   ├─ frontend-dev: 开发用户界面 (T03, T04)
   └─ test-dev: 编写用户模块测试 (T05, T06)
📤 已派发 6 个任务

[04:00:20] 步骤 4：执行 + 汇总
🔄 各 Team 并行执行
   ├─ backend-dev: T01 完成 50%...100% ✅
   ├─ frontend-dev: T03 完成 50%...100% ✅
   └─ test-dev: T05 执行中...
📊 result-aggregator 持续汇总进度
✅ 所有子任务完成

[04:00:30] 步骤 5：测试 + 交付
🧪 执行 UT → IT → E2E
   ├─ UT: 45 tests, 0 failures, 85% ✅
   ├─ E2E: 4 scenarios, 0 failures ✅
   ├─ Security: 0 vulnerabilities ✅
   └─ Performance: all passed ✅
🚀 部署完成
✅ 用户管理模块完成交付
```

---

## Team 成员执行日志

### backend-dev-1 日志
```
[04:00:20] backend-dev-1: 收到任务 T01, T02
[04:00:25] backend-dev-1: 开始开发用户注册 API
[04:05:00] backend-dev-1: T01 完成 50%
[04:10:00] backend-dev-1: T01 完成 100% ✅
[04:10:01] backend-dev-1: 开始开发用户登录 API
[04:15:00] backend-dev-1: T02 完成 100% ✅
[04:15:02] backend-dev-1: 发送消息 → pm-agent: T01, T02 已完成
```

### frontend-dev-1 日志
```
[04:00:21] frontend-dev-1: 收到任务 T03, T04
[04:00:26] frontend-dev-1: 开始开发个人信息页面
[04:05:00] frontend-dev-1: T03 完成 50%
[04:10:00] frontend-dev-1: T03 完成 100% ✅
[04:10:01] frontend-dev-1: 开始开发注册登录页面
[04:15:00] frontend-dev-1: T04 完成 100% ✅
[04:15:02] frontend-dev-1: 发送消息 → pm-agent: T03, T04 已完成
```

### qa-dev-1 日志
```
[04:00:22] qa-dev-1: 收到任务 T05, T06
[04:00:27] qa-dev-1: 开始编写用户模块测试用例
[04:05:00] qa-dev-1: T05 完成 50%
[04:10:00] qa-dev-1: T05 完成 100% ✅
[04:10:01] qa-dev-1: 开始执行集成测试
[04:15:00] qa-dev-1: T06 完成 100% ✅
[04:15:02] qa-dev-1: 发送消息 → pm-agent: T05, T06 已完成
```

### pm-agent 汇总日志
```
[04:00:20] pm-agent: Team "dev-user-001" 创建成功
[04:00:20] pm-agent: 派发 6 个任务到 Team members
[04:00:21] pm-agent: 等待 backend-dev-1, frontend-dev-1, qa-dev-1
[04:15:02] pm-agent: 收到 backend-dev-1 消息: T01, T02 完成
[04:15:02] pm-agent: 收到 frontend-dev-1 消息: T03, T04 完成
[04:15:02] pm-agent: 收到 qa-dev-1 消息: T05, T06 完成
[04:15:03] pm-agent: 汇总结果，准备进入测试阶段
[04:35:00] pm-agent: 测试完成，触发部署
[04:36:15] pm-agent: 部署完成，向用户报告结果
```

---

## 更新日志

### v3.1 (2026-05-05)
- ✨ 新增步骤 1 日志输出格式
- ✨ 新增步骤 2 日志输出格式
- ✨ 新增步骤 3 日志输出格式
- ✨ 新增步骤 4 日志输出格式
- ✨ 新增步骤 5 日志输出格式
- ✨ 新增 Team 成员执行日志示例
- ✨ 新增 pm-agent 汇总日志示例
- 📝 完善协作示例，增加完整执行流程

### v3.0 (2026-05-05)
- ✨ 新增 Agent 协作架构图
- ✨ 新增 Team 模式派发示例
- ✨ 新增 Skill 调用指南
- ✨ 新增 Agent 路由表
- ✨ 新增按需求类型的 Skill 推荐
- 📝 完善协作示例

### v2.0 (2026-05-05)
- 添加构建后验证步骤
- 添加 lint 检查集成

### v1.0 (2026-05-05)
- 初始版本创建
- 添加完整的 4 步工作流

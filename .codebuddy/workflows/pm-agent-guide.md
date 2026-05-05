# pm-agent 执行指南 v2.0

> **版本**：v2.0
> **更新时间**：2026-05-05
> **目标**：完整串联所有 Agent 和 Skill，实现自动化协作

---

## 一、pm-agent 核心职责

pm-agent 是整个 Agent 体系的「总指挥」，负责：

| 职责 | 说明 | 核心 Skill |
|------|------|-----------|
| **Agent 调度** | 扫描、注册、路由 | `agent-registry` |
| **任务分发** | 分解任务、智能派发 | `task-dispatcher` |
| **结果聚合** | 收集、汇总、报告 | `result-aggregator` |
| **项目管理** | 规划、资源、追踪 | `timeline-planner`, `resource-allocator` |

---

## 二、执行流程

### 标准执行流程

```
用户请求
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 步骤 1：扫描 Agents                                         │
│                                                              │
│ 使用 agent-registry skill：                                  │
│ 1. 扫描 skills/ 目录下所有 -agent 目录                      │
│ 2. 读取各 Agent 的 SKILL.md 获取能力描述                     │
│ 3. 构建可用 Agent 能力矩阵                                    │
│ 4. 输出：{ agent: string, skills: string[], status: 'idle' }[]
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 步骤 2：解析需求 + 路由                                      │
│                                                              │
│ 使用 task-dispatcher skill：                                 │
│ 1. 解析用户需求，识别任务类型                                │
│ 2. 匹配 Agent 路由规则                                      │
│ 3. 分解任务到原子级别                                        │
│ 4. 输出：任务列表 + Agent 分配                               │
│                                                              │
│ 路由规则：                                                    │
│ - 前端/页面/组件 → frontend-agent                           │
│ - 后端/API/服务 → backend-agent                            │
│ - 架构/设计 → architecture-agent                            │
│ - 测试/Bug → qa-agent                                      │
│ - 部署/CI/CD → devops-agent                                │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 步骤 3：执行阶段（根据需求类型选择）                          │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 场景 A：新产品/功能开发                                  │ │
│ │                                                          │ │
│ │ 阶段 1：市场竞品分析（product-agent）                    │ │
│ │  ├─ admapix → 竞品查找                                  │ │
│ │  ├─ competitor-analyzer → 竞品分析                       │ │
│ │  └─ prd-generator → 市场需求报告                        │ │
│ │                                                          │ │
│ │ 阶段 2：产品需求分析（product-agent）                    │ │
│ │  ├─ task-dispatcher → WBS 分解                          │ │
│ │  └─ prd-generator → PRD 文档                           │ │
│ │                                                          │ │
│ │ 阶段 3：UI/UX 设计（ui-ux-agent）                       │ │
│ │  ├─ nanobanana-pro → 设计稿生成                         │ │
│ │  └─ ui-ux-agent → 色彩规范                              │ │
│ │                                                          │ │
│ │ 阶段 4：开发执行（frontend/backend agents）              │ │
│ │  ├─ task-dispatcher → 任务派发                          │ │
│ │  ├─ frontend-agent → 前端开发（Team 模式）              │ │
│ │  ├─ backend-agent → 后端开发（Team 模式）               │ │
│ │  └─ result-aggregator → 进度汇总                        │ │
│ │                                                          │ │
│ │ 阶段 5：测试（qa-agent）                                 │ │
│ │  ├─ unit-test-generator → 单元测试                      │ │
│ │  ├─ e2e-test-designer → E2E 测试                        │ │
│ │  ├─ security-scanner → 安全扫描                         │ │
│ │  └─ performance-tester → 性能测试                       │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 场景 B：前端需求                                        │ │
│ │                                                          │ │
│ │ 阶段 1：需求理解                                        │ │
│ │  └─ task-dispatcher → 任务分解                          │ │
│ │                                                          │ │
│ │ 阶段 2：UI 设计（可选）                                 │ │
│ │  └─ ui-ux-agent → 设计稿                               │ │
│ │                                                          │ │
│ │ 阶段 3：开发执行                                        │ │
│ │  ├─ frontend-agent → 前端开发                          │ │
│ │  └─ code-review → 代码审查                              │ │
│ │                                                          │ │
│ │ 阶段 4：测试                                            │ │
│ │  └─ qa-agent → E2E 测试                                 │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 场景 C：后端需求                                        │ │
│ │                                                          │ │
│ │ 阶段 1：需求理解                                        │ │
│ │  └─ task-dispatcher → 任务分解                          │ │
│ │                                                          │ │
│ │ 阶段 2：架构设计                                        │ │
│ │  ├─ architecture-agent → API 设计                       │ │
│ │  └─ database-architect → 数据库设计                      │ │
│ │                                                          │ │
│ │ 阶段 3：开发执行                                        │ │
│ │  ├─ backend-agent → API 开发                           │ │
│ │  └─ code-review → 代码审查                              │ │
│ │                                                          │ │
│ │ 阶段 4：测试                                            │ │
│ │  └─ qa-agent → API 测试 + 集成测试                      │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 步骤 4：结果聚合 + 交付                                     │
│                                                              │
│ 使用 result-aggregator skill：                               │
│ 1. 收集所有阶段的产出物                                      │
│ 2. 汇总执行结果                                              │
│ 3. 生成最终交付报告                                          │
│ 4. 输出：交付清单                                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 三、Skills 调用规范

### 3.1 必须调用的 Skills

| 阶段 | Skills | 说明 |
|------|--------|------|
| 扫描 | `agent-registry` | 扫描可用 Agents |
| 路由 | `task-dispatcher` | 分解任务并路由 |
| 开发 | `component-development` | 前端组件开发 |
| 开发 | `api-design-patterns` | 后端 API 开发 |
| 测试 | `unit-test-generator` | 单元测试 |
| 测试 | `e2e-test-designer` | E2E 测试 |
| 汇总 | `result-aggregator` | 结果聚合 |

### 3.2 可选调用的 Skills

| 阶段 | Skills | 说明 |
|------|--------|------|
| 需求 | `market-analyzer` | 市场分析 |
| 需求 | `user-persona-builder` | 用户画像 |
| 需求 | `prd-generator` | PRD 生成 |
| 架构 | `tech-stack-selector` | 技术选型 |
| 架构 | `system-architect` | 系统架构 |
| 架构 | `database-architect` | 数据库设计 |
| 架构 | `api-designer` | API 设计 |
| 架构 | `senior-architect` | 架构评审 |
| 测试 | `security-scanner` | 安全扫描 |
| 测试 | `performance-tester` | 性能测试 |

### 3.3 Skills 调用格式

```
pm-agent → [Agent]:
  请使用 [Skill] 完成以下任务：
  - 输入：[输入描述]
  - 输出：[输出描述]
  - 要求：[具体要求]
```

---

## 四、Team 协作模式

### 4.1 Team 创建

```
pm-agent:
  使用 task 工具创建 Team：
  
  task(name: "frontend-team", 
       team_name: "dev-{timestamp}",
       prompt: "前端开发 Team，负责页面和组件开发")
       
  task(name: "backend-team",
       team_name: "dev-{timestamp}", 
       prompt: "后端开发 Team，负责 API 和服务开发")
       
  task(name: "qa-team",
       team_name: "dev-{timestamp}",
       prompt: "测试 Team，负责测试用例和执行")
```

### 4.2 任务派发

```
pm-agent:
  并行派发任务到 Team members：
  
  task(name: "frontend-dev-1", team_name: "dev-001",
       prompt: "开发用户登录页面...",
       depends_on: ["backend-dev-1"])  // 可选：依赖关系
       
  task(name: "backend-dev-1", team_name: "dev-001",
       prompt: "开发用户登录 API...")
```

### 4.3 消息传递

```
pm-agent:
  广播消息给 Team：
  
  send_message(type: "broadcast",
               content: "PRD 和设计稿已确认，各 Team 可以开始开发")
  
  点对点消息：
  
  send_message(recipient: "frontend-dev-1",
               content: "后端 API 已就绪，可以开始对接")
```

### 4.4 结果收集

```
pm-agent:
  使用 result-aggregator 收集结果：
  
  result-aggregator:
    - 接收 frontend-team 消息：T01, T02 完成 ✅
    - 接收 backend-team 消息：T03, T04 完成 ✅
    - 接收 qa-team 消息：T05, T06 完成 ✅
    
    生成聚合报告...
```

---

## 五、日志输出规范

### 5.1 阶段日志格式

```
[{timestamp}] [{level}] [{stage}] {message}
```

示例：

```
[2026-05-05 21:30:00] [INFO] [STAGE-1] 需求理解 开始
[2026-05-05 21:30:01] [INFO] [STAGE-1] 调用 skill: agent-registry
[2026-05-05 21:30:02] [INFO] [STAGE-1] 扫描完成: 12 个 Agents 可用
[2026-05-05 21:30:03] [INFO] [STAGE-1] 调用 skill: task-dispatcher
[2026-05-05 21:30:05] [INFO] [STAGE-1] 任务分解完成: 6 个子任务
[2026-05-05 21:30:06] [INFO] [STAGE-1] Agent 路由确定
[2026-05-05 21:30:07] [INFO] [STAGE-1] ✅ 需求理解完成
```

### 5.2 Team 日志格式

```
[{timestamp}] [TEAM] {message}
```

示例：

```
[2026-05-05 21:30:15] [TEAM] 创建 Team: dev-20260505-001
[2026-05-05 21:30:16] [TEAM] 成员:
[2026-05-05 21:30:16] [TEAM]   ├─ backend-team: backend-dev-1, backend-dev-2
[2026-05-05 21:30:16] [TEAM]   ├─ frontend-team: frontend-dev-1
[2026-05-05 21:30:16] [TEAM]   └─ qa-team: qa-dev-1
[2026-05-05 21:30:17] [TEAM] 派发任务: T01 → backend-dev-1
[2026-05-05 21:30:17] [TEAM] 派发任务: T02 → backend-dev-1
```

### 5.3 结果聚合日志格式

```
[{timestamp}] [AGGREGATOR] {message}
```

示例：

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

## 六、完整执行示例

### 示例 1：开发用户管理模块

```
用户：请使用 pm-agent 帮我开发用户管理模块，包括注册、登录、个人中心

pm-agent:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 需求理解
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[21:30:00] 步骤 1：扫描 Agents
[21:30:01] ✅ 扫描完成：12 个 Agents 可用
[21:30:02] ✅ 可用 Agents: pm-agent, frontend-agent, backend-agent, qa-agent, ...

[21:30:03] 步骤 2：解析需求
[21:30:04] 📝 需求识别：后端 API + 前端页面 + 测试
[21:30:05] 🎯 Agent 路由确定：
[21:30:05]   ├─ backend-agent → 用户注册 API、用户登录 API
[21:30:05]   ├─ frontend-agent → 注册页面、登录页面、个人中心页面
[21:30:05]   └─ qa-agent → 用户模块测试
[21:30:06] 任务分解完成：6 个子任务

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏗️ 架构设计
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[21:30:10] 调用 api-designer → 用户管理 API 规范
[21:30:15] 调用 database-architect → 用户表设计
[21:30:20] ✅ 架构评审通过

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👥 Team 派发
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[21:30:25] 创建 Team: dev-user-001
[21:30:26] Team 成员：
[21:30:26]   ├─ 🏗️ backend-team
[21:30:26]   │   └─ backend-dev-1 (在线)
[21:30:26]   ├─ 🎨 frontend-team
[21:30:26]   │   └─ frontend-dev-1 (在线)
[21:30:26]   └─ 🧪 qa-team
[21:30:26]       └─ qa-dev-1 (在线)
[21:30:27] 广播：用户管理模块开发开始，请查阅架构文档

[21:30:28] 📤 派发任务：
[21:30:28]   ├─ → backend-dev-1: T01 用户注册 API
[21:30:28]   ├─ → backend-dev-1: T02 用户登录 API
[21:30:28]   ├─ → frontend-dev-1: T03 注册页面
[21:30:28]   ├─ → frontend-dev-1: T04 登录页面
[21:30:28]   ├─ → frontend-dev-1: T05 个人中心页面
[21:30:28]   └─ → qa-dev-1: T06 用户模块测试

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 开发执行
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[21:35:00] backend-dev-1 进度: T01 完成 50%
[21:35:01] frontend-dev-1 进度: T03 完成 30%
[21:40:00] backend-dev-1 进度: T01 完成 100% ✅
[21:40:01] backend-dev-1 进度: T02 完成 50%
[21:45:00] backend-dev-1 进度: T02 完成 100% ✅
[21:45:01] frontend-dev-1 进度: T03 完成 100% ✅
[21:45:02] frontend-dev-1 进度: T04 完成 50%
[21:50:00] frontend-dev-1 进度: T04 完成 100% ✅
[21:50:01] frontend-dev-1 进度: T05 完成 50%
[21:55:00] frontend-dev-1 进度: T05 完成 100% ✅
[21:55:01] qa-dev-1 进度: T06 完成 30%
[22:00:00] qa-dev-1 进度: T06 完成 100% ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 测试结果
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[22:00:05] 执行单元测试
[22:00:05]   ├─ backend/api/user/register.test.ts ... ✅ PASS (12/12)
[22:00:05]   ├─ backend/api/user/login.test.ts ... ✅ PASS (10/10)
[22:00:05]   └─ frontend/pages/profile.test.ts ... ✅ PASS (15/15)
[22:00:10] 📊 UT 结果: 37 tests, 0 failures, 85% 覆盖率 ✅

[22:00:15] 执行 E2E 测试
[22:00:15]   ├─ 用户注册流程 ... ✅ PASS
[22:00:15]   ├─ 用户登录流程 ... ✅ PASS
[22:00:15]   └─ 个人信息修改流程 ... ✅ PASS
[22:00:20] 📊 E2E 结果: 3 scenarios, 0 failures ✅

[22:00:25] 执行安全扫描
[22:00:25]   ├─ SQL 注入检测 ... ✅ PASS
[22:00:25]   ├─ XSS 漏洞检测 ... ✅ PASS
[22:00:25]   └─ CSRF 防护检测 ... ✅ PASS
[22:00:30] 📊 安全扫描结果: 0 vulnerabilities ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ 交付完成
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📦 交付清单：
├── 需求文档
│   ├── PRD_用户管理.md
│   └── WBS分解_用户管理.md
├── 架构文档
│   ├── API规范_用户管理.yaml
│   └── 数据库设计_用户管理.md
├── 源代码
│   ├── backend/api/user/ (注册、登录 API)
│   └── frontend/pages/user/ (注册、登录、个人中心页面)
└── 测试报告
    ├── UT报告_用户管理.html
    ├── E2E报告_用户管理.html
    └── 安全报告_用户管理.md

🎉 用户管理模块开发完成！
```

---

## 七、Agent 路由速查

| 需求关键词 | 主导 Agent | 协作 Agents | 典型 Skills |
|-----------|-----------|------------|-------------|
| 新产品、功能开发 | product-agent | frontend, backend, qa | prd-generator, market-analyzer |
| 前端、页面、组件 | frontend-agent | ui-ux-agent | component-development, code-review |
| 后端、API、数据库 | backend-agent | architecture-agent | api-design-patterns, database-optimization |
| 架构、技术方案 | architecture-agent | devops-agent | system-architect, tech-stack-selector |
| 测试、自动化、Bug | qa-agent | 对应领域 Agent | unit-test-generator, e2e-test-designer |
| 部署、CI/CD、容器 | devops-agent | architecture-agent | cicd-pipeline, containerization |
| AI、机器学习 | ai-ml-agent | ai-optimization-agent | model-training, prompt-optimization |
| 产品、需求、竞品 | product-agent | ui-ux-agent, marketing-agent | competitor-analyzer, prd-generator |
| UI/UX 设计 | ui-ux-agent | product-agent | nanobanana-pro, ux-research |
| 性能优化 | ai-optimization-agent | architecture-agent | performance-audit, optimization |

---

## 八、故障排除

### 问题 1：Agent 无法找到

```
检查 agent-registry 是否正确扫描：
1. 确认 Agent 目录下有 SKILL.md
2. 确认 Agent 目录命名格式为 {name}-agent
3. 确认 skill.toml 中 agent = true
```

### 问题 2：任务派发失败

```
检查 task-dispatcher：
1. 确认任务描述清晰
2. 确认 Agent 能力匹配
3. 确认 Team 已正确创建
```

### 问题 3：Skills 调用失败

```
检查 Skills 调用链：
1. 确认 Skill 路径正确
2. 确认依赖的 Skills 已执行
3. 确认输出格式正确
```

---

## 九、相关文档

- [pm-workflow-v2.0](pm-workflow-v2.0.md) - 工作流配置详解
- [agent-orchestrator.ts](agent-orchestrator.ts) - 工作流引擎实现
- [dev-workflow.md](dev-workflow.md) - 开发工作流
- [enterprise-workflow.md](enterprise-workflow.md) - 企业级工作流

---

*由 Ethan Auto-Pilot 生成 | 2026-05-05 | pm-agent-guide v2.0*

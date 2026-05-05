# Enterprise Workflow v1.0 - 企业级端到端产品开发流程

> **版本**：v1.0
> **更新时间**：2026-05-05
> **核心定位**：从需求到交付的完整产品开发流程
> **适用场景**：新产品开发、功能迭代、Bug修复

---

## 概述

这是一个**企业级端到端产品开发流程**，通过 pm-agent 统一协调 product-agent、ui-ux-agent、frontend-agent、backend-agent、qa-agent 等专业 Agents，确保：
- 需求经过市场验证
- 设计追求极致体验
- 开发高效并行协作
- 测试覆盖完整闭环

### 核心价值

| 价值点 | 说明 |
|--------|------|
| **市场导向** | 每个需求都经过竞品分析和市场验证 |
| **体验至上** | UI/UX 设计追求极致用户体验 |
| **高效协作** | Team 模式并行开发 |
| **质量闭环** | 所有修改都经过完整测试 |

---

## 流程总览

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           用户指令 → pm-agent                                   │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段一：市场竞品分析（6 Skills）                                            │
    │ ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐ │
    │ │竞品查找 │→│竞品分析 │→│竞品拆解 │→│市场调研 │→│前景分析 │→│需求产出│ │
    │ └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────┘ │
    │    T01           T02           T03        T04         T05         T06  │
    │                              ↑ 并行执行 ↑                                  │
    └─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段二：产品需求分析（3 Skills）                                            │
    │ ┌─────────┐  ┌─────────┐  ┌─────────┐                                    │
    │ │需求分析 │→│需求拆解 │→│需求完善 │→ PRD文档 → 下发PM + UI/UX              │
    │ └─────────┘  └─────────┘  └─────────┘                                    │
    │      T07         T08         T09                                          │
    └─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段三：UI/UX设计（2 Skills）                                              │
    │ ┌───────────────┐  ┌─────────────────┐                                    │
    │ │高级UE/UI出图  │  │色彩风格规范植入 │                                    │
    │ └───────────────┘  └─────────────────┘                                    │
    │       T10               T11           设计稿 → 下发开发                   │
    └─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段四：开发执行（Team模式并行）                                            │
    │                                                                          │
    │  pm-agent 任务派发 → 创建 Team "dev-{timestamp}"                          │
    │                                                                          │
    │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐         │
    │  │   前端Team       │  │   后端Team       │  │   架构Team       │         │
    │  │  frontend-agent  │  │  backend-agent   │  │architecture-agent│         │
    │  │       T13        │  │       T14        │  │       T15        │         │
    │  └──────────────────┘  └──────────────────┘  └──────────────────┘         │
    │                                                                          │
    │  result-aggregator 持续汇总进度                                           │
    └─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段五：测试（完整测试流程）                                                │
    │                                                                          │
    │  ┌─────────┐  ┌─────────┐  ┌──────────┐  ┌────────┐  ┌──────────┐        │
    │  │API测试  │  │启动测试 │  │用例设计  │  │场景覆盖│  │质量保证  │        │
    │  │  T16    │  │  T17    │  │  T18     │  │  T19   │  │   T20    │        │
    │  └─────────┘  └─────────┘  └──────────┘  └────────┘  └──────────┘        │
    │                                                                          │
    │  覆盖率：UT≥80% | E2E=100% | API=100%                                    │
    └─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │ 阶段六：交付                                                              │
    │                                                                          │
    │  result-aggregator 汇总 → 最终交付物                                       │
    │                                                                          │
    │  交付清单：                                                               │
    │  □ 市场需求报告  □ PRD文档  □ 设计稿  □ 源代码  □ 测试报告  □ 部署文档  │
    └─────────────────────────────────────────────────────────────────────────┘
```

---

## Agent 协作架构

```mermaid
graph TB
    subgraph 用户层
        User[用户指令]
    end
    
    subgraph pm-agent层
        PM[pm-agent<br/>任务派发中心]
        Registry[agent-registry]
        Dispatcher[task-dispatcher]
        Aggregator[result-aggregator]
    end
    
    subgraph 产品域
        Product[product-agent<br/>产品经理]
        Competitor[竞品分析<br/>6 Skills]
        Requirements[需求分析<br/>3 Skills]
    end
    
    subgraph 设计域
        UIUX[ui-ux-agent<br/>UI/UX设计师]
        UEDesign[UE/UI设计<br/>2 Skills]
    end
    
    subgraph 开发域
        Frontend[frontend-agent<br/>前端工程师]
        Backend[backend-agent<br/>后端工程师]
        Architecture[architecture-agent<br/>架构师]
    end
    
    subgraph 质量域
        QA[qa-agent<br/>QA工程师]
        APITest[API测试]
        E2ETest[E2E测试]
        SecurityTest[安全测试]
        PerfTest[性能测试]
    end
    
    User --> PM
    PM --> Registry
    PM --> Dispatcher
    PM --> Aggregator
    
    Dispatcher --> Product
    Dispatcher --> UIUX
    Dispatcher --> Frontend
    Dispatcher --> Backend
    Dispatcher --> QA
    
    Product --> Competitor
    Product --> Requirements
    
    UIUX --> UEDesign
    
    Frontend --> Team_FE[前端Team]
    Backend --> Team_BE[后端Team]
    Architecture --> Team_ARCH[架构Team]
    
    Team_FE --> Aggregator
    Team_BE --> Aggregator
    Team_ARCH --> Aggregator
    
    QA --> APITest
    QA --> E2ETest
    QA --> SecurityTest
    QA --> PerfTest
    
    APITest --> Aggregator
    E2ETest --> Aggregator
    SecurityTest --> Aggregator
    PerfTest --> Aggregator
    
    Aggregator --> Result[最终交付物]
```

---

## 阶段一：市场竞品分析

**主导 Agent**：product-agent
**核心目标**：通过竞品分析和市场调研，确保需求有市场价值

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T01 | **竞品查找** | admapix, multi-search-engine | 需求描述 | 竞品列表（5-10个） |
| T02 | **竞品分析** | competitor-analyzer | 竞品列表 | 功能对比表、用户评价 |
| T03 | **竞品需求拆解** | market-analyzer | 竞品信息 | 竞品功能点清单 |
| T04 | **市场调研** | market-analyzer, user-persona-builder | 功能点清单 | 市场报告、用户画像 |
| T05 | **市场前景分析** | market-analyzer | 市场报告 | 增长潜力报告、机会点 |
| T06 | **市场需求产出** | prd-generator | 所有分析结果 | 市场需求报告.md |

### 执行示例

```markdown
## 阶段一执行示例

pm-agent → product-agent：

T01 竞品查找：
```
请使用 admapix 搜索 "[竞品关键词]"，获取前10个竞品信息
请使用 multi-search-engine 搜索 "[行业关键词] 竞品"，获取更多竞品
```

T02-T05 并行执行：
```
请使用 competitor-analyzer 分析 [竞品名称] 的功能
请使用 market-analyzer 调研市场规模和趋势
请使用 user-persona-builder 生成目标用户画像
```

T06 市场需求产出：
```
请使用 prd-generator 生成市场需求报告，包含：
- 竞品功能对比
- 市场需求点
- 差异化机会
- 市场潜力评估
```
```

### 产出物

| 产出 | 文件名 | 说明 |
|------|--------|------|
| 竞品列表 | `竞品列表_{date}.md` | 5-10个主要竞品及链接 |
| 竞品分析报告 | `竞品分析_{date}.md` | 功能对比、优劣势分析 |
| 市场报告 | `市场报告_{date}.md` | 市场规模、趋势、用户画像 |
| 市场需求报告 | `市场需求报告_{date}.md` | **核心产出**，作为阶段二输入 |

---

## 阶段二：产品需求分析

**主导 Agent**：product-agent
**核心目标**：将市场信息转化为可执行的产品需求

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T07 | **需求分析** | prd-generator | 市场需求报告 | 需求评估报告（合理性/优先级/可行性） |
| T08 | **需求拆解** | task-dispatcher | 评估报告 | WBS任务分解表 |
| T09 | **需求完善与产出** | prd-generator | WBS分解 | **PRD文档**，下发PM和UI/UX |

### 执行示例

```markdown
## 阶段二执行示例

pm-agent → product-agent：

T07 需求分析：
```
请使用 prd-generator 分析需求：
输入：市场需求报告
输出：每个需求的【合理性】【优先级】【可行性】评估
```

T08 需求拆解：
```
请使用 task-dispatcher 拆解需求：
输入：经过评估的需求列表
输出：WBS任务分解表（分解到4h内可完成的任务）
```

T09 需求完善与产出：
```
请使用 prd-generator 生成PRD：
输入：WBS分解表
输出：完整的PRD文档，包含：
- 产品概述
- 功能规格
- 非功能需求
- 验收标准
- 下发给：pm-agent + ui-ux-agent
```
```

### 产出物

| 产出 | 文件名 | 说明 |
|------|--------|------|
| 需求评估报告 | `需求评估_{date}.md` | 每个需求的合理性/优先级/可行性 |
| WBS任务分解 | `WBS分解_{date}.md` | 可执行的任务列表 |
| **PRD文档** | `PRD_{date}.md` | **核心产出**，作为阶段三、四输入 |

---

## 阶段三：UI/UX设计

**主导 Agent**：ui-ux-agent
**核心目标**：打造极致用户体验

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T10 | **高级UE/UI出图** | nanobanana-pro, ui-ux-agent | PRD文档 | 高质量设计稿（PNG/Figma） |
| T11 | **色彩风格规范植入** | ui-ux-agent | PRD文档 | 色彩规范文档、风格指南 |

### 设计原则

```
1. 用户体验优先
   - 操作路径最短化
   - 认知负担最小化
   - 反馈即时化

2. 视觉设计规范
   - 色彩体系统一
   - 组件风格一致
   - 动效自然流畅

3. 交互设计标准
   - 符合用户心智模型
   - 支持多种交互方式
   - 容错性设计
```

### 执行示例

```markdown
## 阶段三执行示例

pm-agent → ui-ux-agent：

T10 高级UE/UI出图：
```
请使用 nanobanana-pro 生成设计稿：
- 输入：PRD文档中的功能描述
- 风格：简洁、现代、专业
- 输出：页面设计稿（PNG格式）

请使用 ui-ux-agent 进行UE设计：
- 输入：PRD文档
- 输出：交互流程图、用户旅程图
```

T11 色彩风格规范：
```
请使用 ui-ux-agent 确定色彩规范：
- 主色调：根据产品定位选择
- 辅助色：确保对比度和可读性
- 功能色：成功/警告/错误/信息
- 输出：色彩规范文档.md
```
```

### 产出物

| 产出 | 文件名 | 说明 |
|------|--------|------|
| 页面设计稿 | `设计稿_{页面名}_{date}.png` | 每个页面的高质量设计 |
| 交互流程图 | `交互流程图_{date}.md` | 用户操作路径 |
| 色彩规范 | `色彩规范_{date}.md` | 主色、辅色、功能色定义 |
| 风格指南 | `风格指南_{date}.md` | 组件样式、字体、间距规范 |

---

## 阶段四：开发执行

**主导 Agent**：pm-agent
**核心目标**：高效并行开发，Team模式协作

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T12 | **任务派发** | task-dispatcher, resource-allocator | PRD + WBS | Team创建 + 任务分配 |
| T13 | **前端开发** | frontend-agent Team | PRD + 设计稿 | 前端代码 |
| T14 | **后端开发** | backend-agent Team | PRD + API规范 | 后端代码 |
| T15 | **架构实现** | architecture-agent | PRD + 架构方案 | 架构文档 |

### Team 派发示例

```typescript
## 阶段四执行示例

pm-agent 执行：

T12 任务派发：
```
1. 使用 task-dispatcher 分解任务
2. 使用 resource-allocator 分配资源
3. 创建 Team：team_create(team_name: "dev-{timestamp}")

Team 结构：
├── 前端Team
│   ├── frontend-dev-1: 页面组件开发
│   ├── frontend-dev-2: 状态管理开发
│   └── ui-ux-dev: UI优化
│
├── 后端Team
│   ├── backend-dev-1: API开发
│   ├── backend-dev-2: 数据库开发
│   └── architecture-dev: 架构实现
│
└── 测试Team（可选）
    ├── ut-dev: 单元测试
    └── e2e-dev: E2E测试
```

并行派发任务：
```typescript
task(name: "frontend-dev", team_name: "dev-001", 
     prompt: "根据PRD和设计稿开发前端页面...")

task(name: "backend-dev", team_name: "dev-001", 
     prompt: "根据PRD和API规范开发后端服务...")

task(name: "architecture-dev", team_name: "dev-001", 
     prompt: "根据架构方案实现架构落地...")

send_message(type: "broadcast", 
            content: "PRD和设计稿已确认，各Team可以开始开发...")
```

团队协作：
```typescript
// 定期同步进度
send_message(recipient: "frontend-dev", 
            content: "后端API已就绪，可以开始对接...")

// 结果汇总
result-aggregator → 收集各Team产出
```

### 依赖关系

```
T12 任务派发 ─────────────────────────────────────┐
                                                 │
        ┌─────────────────┬─────────────────┐    │
        ▼                 ▼                 ▼    │
   T13 前端Team      T14 后端Team      T15 架构Team
        │                 │                 │
        └─────────────────┼─────────────────┘    │
                          ▼
                   result-aggregator
```

### 产出物

| 产出 | 目录 | 说明 |
|------|------|------|
| 前端代码 | `src/` | React/Vue 组件、页面、状态管理 |
| 后端代码 | `api/` | API 接口、服务逻辑 |
| 架构文档 | `docs/architecture/` | 架构图、数据库设计、API文档 |
| 部署配置 | `deploy/` | Docker、CI/CD配置 |

---

## 阶段五：测试

**主导 Agent**：qa-agent
**核心目标**：完整测试覆盖，保证交付质量

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T16 | **API测试** | qa-agent, API测试工具 | API接口文档 | API测试报告 |
| T17 | **项目启动测试** | qa-agent | 部署配置 | 环境验证报告 |
| T18 | **测试用例设计** | test-case-generator | PRD文档 | 测试用例集 |
| T19 | **测试场景覆盖** | e2e-test-designer, qa-agent | 测试用例 | UT/IT/E2E报告 |
| T20 | **质量保证** | security-scanner, performance-tester | 源代码 | 安全报告 + 性能报告 |

### 测试流程

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              测试流程                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  T16 API测试 ───────────────────────────────────────────────────────────┐   │
│  ├── 功能测试：接口功能是否正常                                             │   │
│  ├── 边界测试：参数边界、异常处理                                         │   │
│  ├── 安全测试：鉴权、授权、参数校验                                        │   │
│  └── 性能测试：响应时间、并发处理                                          │   │
│                                                                              │
│  T17 启动测试 ───────────────────────────────────────────────────────────┐   │
│  ├── 环境验证：Node/Python环境、依赖安装                                   │   │
│  ├── 配置检查：环境变量、配置文件                                          │   │
│  ├── 服务启动：开发服务器、数据库连接                                      │   │
│  └── 健康检查：/health端点、基础功能验证                                  │   │
│                                                                              │
│  T18 用例设计 ───────────────────────────────────────────────────────────┐   │
│  ├── 功能用例：根据PRD设计功能测试用例                                    │   │
│  ├── 边界用例：正常/异常/边界值                                           │   │
│  ├── 场景用例：用户操作路径                                               │   │
│  └── 回归用例：历史Bug修复验证                                            │   │
│                                                                              │
│  T19 场景覆盖 ───────────────────────────────────────────────────────────┐   │
│  ├── 单元测试(UT)：覆盖率 ≥ 80%                                           │   │
│  ├── 集成测试(IT)：模块联调                                               │   │
│  └── 端到端测试(E2E)：用户操作路径，覆盖率 = 100%                          │   │
│                                                                              │
│  T20 质量保证 ───────────────────────────────────────────────────────────┐   │
│  ├── 安全扫描：OWASP Top 10、敏感信息检测                                 │   │
│  ├── 性能测试：压力测试、负载测试                                          │   │
│  ├── 可用性测试：可访问性、兼容性                                         │   │
│  └── 代码质量：lint、格式、重复代码                                       │   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 测试覆盖率标准

| 测试类型 | 覆盖率要求 | 工具 |
|---------|-----------|------|
| 单元测试 (UT) | ≥ 80% | Jest, Vitest, Pytest |
| 集成测试 (IT) | 核心模块 100% | Supertest, Postman |
| E2E 测试 | 用户路径 100% | Playwright, Cypress |
| API 测试 | 接口 100% | Postman, curl |
| 安全扫描 | OWASP Top 10 | SonarQube, Snyk |

### 执行示例

```markdown
## 阶段五执行示例

pm-agent → qa-agent：

T16 API测试：
```
请执行API测试：
1. 功能测试：验证每个API端点
2. 边界测试：测试参数边界
3. 异常测试：测试错误处理
输出：API测试报告.md
```

T17 启动测试：
```
请执行启动测试：
1. 验证环境配置
2. 验证依赖安装
3. 验证服务启动
4. 验证健康检查
输出：启动测试报告.md
```

T18-T20 并行执行：
```
请执行完整测试：
1. 使用 test-case-generator 设计测试用例
2. 使用 e2e-test-designer 设计E2E测试
3. 使用 security-scanner 进行安全扫描
4. 使用 performance-tester 进行性能测试
输出：完整测试报告.md
```
```

### 产出物

| 产出 | 文件名 | 说明 |
|------|--------|------|
| API测试报告 | `API测试报告_{date}.md` | 接口功能/边界/异常测试结果 |
| 启动测试报告 | `启动测试报告_{date}.md` | 环境验证结果 |
| 测试用例集 | `测试用例集_{date}.md` | 所有测试用例 |
| UT报告 | `UT报告_{date}.html` | 单元测试覆盖率报告 |
| E2E报告 | `E2E报告_{date}.html` | 端到端测试报告 |
| 安全报告 | `安全报告_{date}.md` | 安全扫描结果 |
| 性能报告 | `性能报告_{date}.md` | 性能测试结果 |

---

## 阶段六：交付

**主导 Agent**：pm-agent
**核心目标**：汇总所有产出，输出最终交付物

### Skill 调用

| # | Skill | 工具/方法 | 输入 | 输出 |
|---|-------|----------|------|------|
| T21 | **结果汇总** | result-aggregator | 所有阶段产出 | 汇总报告 |
| T22 | **发布交付** | pm-agent | 汇总报告 | 最终交付物 |

### 交付清单

```
交付物清单
├── 市场需求文档
│   ├── 竞品列表.md
│   ├── 竞品分析报告.md
│   ├── 市场报告.md
│   └── 市场需求报告.md
│
├── 产品设计文档
│   ├── PRD文档.md
│   ├── WBS任务分解.md
│   ├── 设计稿/
│   ├── 交互流程图.md
│   └── 色彩规范.md
│
├── 源代码
│   ├── frontend/ (前端代码)
│   ├── backend/ (后端代码)
│   └── 部署配置/
│
├── 测试文档
│   ├── API测试报告.md
│   ├── 启动测试报告.md
│   ├── 测试用例集.md
│   ├── UT报告.html
│   ├── E2E报告.html
│   ├── 安全报告.md
│   └── 性能报告.md
│
└── 部署文档
    ├── 部署指南.md
    ├── 环境变量说明.md
    └── 运维手册.md
```

### 执行示例

```markdown
## 阶段六执行示例

pm-agent 执行：

T21 结果汇总：
```
请使用 result-aggregator 汇总所有产出：
- 阶段一产出：市场需求报告
- 阶段二产出：PRD文档、WBS分解
- 阶段三产出：设计稿、色彩规范
- 阶段四产出：源代码
- 阶段五产出：所有测试报告

输出：汇总报告.md
```

T22 发布交付：
```
最终交付物检查：
□ 所有文档齐全
□ 源代码可编译
□ 测试全部通过
□ 部署文档完整

确认后输出最终交付物
```
```

---

## Bug修复流程

当发现问题或Bug时，也必须走完整流程：

```
Bug报告 → pm-agent → 竞品分析（可选）→ 需求确认 → UI确认 → 修复开发 → 测试 → 交付
           │                              │
           └──────────────────────────────┘
                    走完整流程
```

### Bug修复示例

```markdown
## Bug修复流程

1. Bug报告 → pm-agent
2. pm-agent 评估：
   - 如果是需求问题 → 走阶段一/二
   - 如果是UI问题 → 走阶段三
   - 如果是代码问题 → 直接派发给开发Team
3. 开发Team 修复
4. qa-agent 执行测试
5. result-aggregator 汇总
6. 交付修复版本
```

---

## Skill 调用速查表

### 按阶段速查

| 阶段 | 必须调用 | 可选调用 |
|------|---------|---------|
| 阶段一 | admapix, multi-search-engine, market-analyzer, competitor-analyzer, user-persona-builder, prd-generator | web_search |
| 阶段二 | prd-generator, task-dispatcher | stakeholder-manager |
| 阶段三 | nanobanana-pro, ui-ux-agent | - |
| 阶段四 | task-dispatcher, resource-allocator, frontend-agent, backend-agent | architecture-agent |
| 阶段五 | qa-agent, test-case-generator, e2e-test-designer, security-scanner, performance-tester | - |
| 阶段六 | result-aggregator | - |

### 按 Agent 速查

| Agent | 管辖 Skills |
|-------|------------|
| product-agent | market-analyzer, competitor-analyzer, user-persona-builder, prd-generator |
| ui-ux-agent | nanobanana-pro, 色彩规范, 交互设计 |
| frontend-agent | component-development, code-review, performance-optimization |
| backend-agent | api-design-patterns, database-optimization, security-audit |
| architecture-agent | system-architect, database-architect, api-designer |
| qa-agent | test-case-generator, e2e-test-designer, security-scanner, performance-tester |
| pm-agent | task-dispatcher, agent-registry, result-aggregator, resource-allocator |

---

## 使用方法

### 触发方式

```
# 标准触发
请使用 pm-agent 帮我开发一个电商系统

# 详细触发
请使用 pm-agent 帮我：
1. 开发用户管理模块
2. 需要包含注册、登录、个人中心
3. 要求极致用户体验
4. 必须经过完整测试
```

### 流程确认

pm-agent 会自动确认：
```
收到指令：开发用户管理模块

确认以下流程：
✅ 阶段一：市场竞品分析（竞品查找 → 竞品分析 → 需求产出）
✅ 阶段二：产品需求分析（需求分析 → 需求拆解 → PRD产出）
✅ 阶段三：UI/UX设计（UE/UI出图 → 色彩规范）
✅ 阶段四：开发执行（前端Team + 后端Team 并行）
✅ 阶段五：测试（API测试 → 启动测试 → 用例设计 → 场景覆盖 → 质量保证）
✅ 阶段六：交付（结果汇总 → 最终交付）

是否开始执行？[Y/n]
```

---

## 更新日志

### v1.0 (2026-05-05)
- ✨ 初始版本发布
- ✨ 完整六阶段端到端流程
- ✨ 明确的 Agent 协作关系
- ✨ 详细的 Skill 调用指南
- ✨ Bug修复流程
- ✨ 交付清单标准

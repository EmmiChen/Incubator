# creat-workflow

AI Workflow Generator — 一键生成 AI 编辑器工作流指令

## 安装

```bash
# 方式一：本地安装并链接（开发者）
cd d:/AIProject/creat-workflow
npm link

# 方式二：全局安装本地路径（其他用户）
npm install -g d:/AIProject/creat-workflow
```

## 使用

```bash
creat auto
```

## 交互流程

```
$ creat auto:

   creat auto  ·  AI Workflow Generator
  ───────────────────────────────────────────────────
  请输入任务背景:  实现用户收藏功能

  ───────────────────────────────────────────────────
  1. ✨ 新需求导入        dev-workflow
       需求理解 → 任务拆解 → 方案设计 → 执行实现
  2. 🔧 功能点实现和问题修复    bugfix-workflow
       需求分析 → 方案设计 → 开发实现 → 测试验证
  3. 📊 产品分析          product-analysis-workflow
       市场洞察 → 产品定位 → 项目规划 → UI评估 → 综合输出
  4. 🚀 UI改版 v2.0       ui-redesign-workflow
       竞品分析 → UI思维图 → 设计系统 → 精美改版
  ───────────────────────────────────────────────────

  请选择工作流: 2

  ✓ 已选择：🔧 功能点实现和问题修复 (bugfix-workflow)

  ✅ 已生成：功能点实现和问题修复（4步）已复制到剪贴板！
  💡 提示：按 Ctrl+V 粘贴到 AI 编辑器
```

## 4 个核心 Pipeline

| # | 工作流 | Pipeline ID | 步数 | Skills | 适用场景 |
|---|--------|-------------|------|--------|---------|
| 1 | ✨ 新需求导入 | dev-workflow | 4步 | 20+ | 新功能/需求开发 |
| 2 | 🔧 **功能点实现和问题修复** | bugfix-workflow | 4步 | 20+ | 功能实现与Bug修复 |
| 3 | 📊 产品分析 | product-analysis-workflow | 5步 | - | 多Agent产品规划分析 |
| 4 | 🚀 UI改版 v2.0 | ui-redesign-workflow | 6步 | - | 竞品分析+UI思维图+精美改版 |

---

## 🔧 功能点实现和问题修复工作流 (bugfix-workflow)

**配备 20+ 专业 Skills 的全栈开发工作流**，支持需求分析、方案设计、开发实现、测试验证全流程。

### Agent 矩阵

| Agent | 职责 | 核心 Skills |
|-------|------|-------------|
| **requirement-agent** | 需求分析 | PRD生成、用户故事、验收标准 |
| **design-agent** | 方案设计 | 架构设计、API设计、数据库设计 |
| **frontend-agent** | 前端实现 | React开发、Vue开发、样式开发 |
| **backend-agent** | 后端实现 | Node.js、Python、数据库 |
| **qa-agent** | 测试验证 | 单元测试、集成测试、E2E测试 |
| **devops-agent** | 部署运维 | CI/CD、容器化、监控部署 |

### 专业 Skills 列表（20个）

#### 需求分析类（3个）
| Skill | 文件 | 描述 |
|-------|------|------|
| PRD生成器 | `skills/01-prd-generator.md` | 生成标准产品需求文档 |
| 用户故事映射器 | `skills/02-user-story-mapper.md` | 提取用户故事和验收标准 |
| 需求优先级排序器 | `skills/03-priority-sorter.md` | MoSCoW优先级分析 |

#### 设计架构类（4个）
| Skill | 文件 | 描述 |
|-------|------|------|
| 架构设计师 | `skills/04-architecture-designer.md` | 系统架构设计 |
| API设计师 | `skills/05-api-designer.md` | RESTful接口设计 |
| 数据库设计师 | `skills/06-database-designer.md` | 数据模型和ER图 |
| UML建模助手 | `skills/07-uml-modeler.md` | 类图和时序图生成 |

#### 前端开发类（4个）
| Skill | 文件 | 描述 |
|-------|------|------|
| React开发助手 | `skills/08-react-helper.md` | React组件和Hooks开发 |
| Vue开发助手 | `skills/09-vue-helper.md` | Vue组件和Composition API |
| TailwindCSS生成器 | `skills/10-tailwindcss-generator.md` | 样式代码生成 |
| 响应式设计检查器 | `skills/11-responsive-checker.md` | 多端适配验证 |

#### 后端开发类（4个）
| Skill | 文件 | 描述 |
|-------|------|------|
| Node.js开发助手 | `skills/12-nodejs-helper.md` | Express/NestJS开发 |
| Python开发助手 | `skills/13-python-helper.md` | Django/FastAPI开发 |
| SQL查询优化器 | `skills/14-sql-optimizer.md` | 数据库查询优化 |
| API文档生成器 | `skills/15-api-doc-generator.md` | Swagger/OpenAPI文档 |

#### 测试验证类（3个）
| Skill | 文件 | 描述 |
|-------|------|------|
| 单元测试生成器 | `skills/16-unit-test-generator.md` | Jest/Vitest测试用例 |
| E2E测试编排器 | `skills/17-e2e-tester.md` | Playwright/Cypress测试 |
| 性能测试助手 | `skills/18-performance-tester.md` | 负载和性能测试 |

#### 部署运维类（2个）
| Skill | 文件 | 描述 |
|-------|------|------|
| CI/CD配置器 | `skills/19-cicd-configurator.md` | GitHub Actions配置 |
| Docker配置生成器 | `skills/20-docker-generator.md` | 容器化配置 |

### 工作流步骤

```
步骤 1: 需求分析 (requirement-agent)
  - 需求理解与分类
  - PRD 生成
  - 任务拆解与优先级排序

步骤 2: 方案设计 (design-agent)
  - 系统架构设计
  - API 设计
  - 数据库设计

步骤 3: 开发实现 (frontend-agent + backend-agent)
  - 前端开发 (React/Vue)
  - 后端开发 (Node.js/Python)
  - 编码规范检查

步骤 4: 测试验证 (qa-agent + devops-agent)
  - 单元测试
  - E2E 测试
  - CI/CD 配置
  - 部署验证
```

### 产出文件结构

```
PROJECT/
├── docs/
│   ├── PRD.md              # 产品需求文档
│   ├── ARCHITECTURE.md    # 架构设计
│   ├── API.md             # API 文档
│   └── DATABASE.md        # 数据库设计
├── src/
│   ├── frontend/          # 前端代码
│   └── backend/          # 后端代码
└── tests/
    ├── unit/             # 单元测试
    └── e2e/              # E2E 测试
```

---

## ✨ 新需求导入工作流 (dev-workflow)

**标准开发流程**，严格遵循 pm-agent v3.0 流程，产品优先，技术支撑。

### pm-agent 调度规则

> 任何新项目必须遵循的执行顺序：
> 1. **product-agent** 先行 → 产出 PRD，定义价值方向
> 2. **ui-ux-agent** 紧随 → 产出设计规范，抓住用户眼球
> 3. **技术 Agent** 接棒 → frontend/backend/architecture 按设计稿实现
> 4. **保障 Agent** 收尾 → QA 测试 + 优化

### 工作流步骤

```
步骤 1: 产品价值定义 (product-agent)
步骤 2: UI设计规范 (ui-ux-agent)
步骤 3: 技术实现 (frontend + backend + architecture)
步骤 4: 测试上线 (qa-agent + devops-agent)
```

---

## 📊 产品分析工作流 (product-analysis-workflow)

**多 Agent 协作分析**，内置市场、产品、项目经理和 UI agent：

```
步骤 1: 市场分析 (market-agent)
步骤 2: 产品分析 (product-agent)
步骤 3: 项目管理规划 (pm-agent)
步骤 4: UI/UX 分析 (ui-ux-agent)
步骤 5: 综合分析与输出
```

---

## 🚀 UI改版工作流 v2.0 (ui-redesign-workflow)

**全新升级的多 Agent 协作 UI 改版工作流**：

```
步骤 1: 市场与竞品分析 (market-agent)
步骤 2: 产品需求与定位 (product-agent)
步骤 3: UI 设计系统 (ui-ux-agent)
步骤 4: UI 思维图与改版方案 (ui-ux-agent)
步骤 5: 前端实现 (frontend-agent)
步骤 6: 项目管理与实施 (pm-agent)
```

---

## 命令行选项

```bash
creat --version    # 显示版本
creat --help       # 显示帮助
creat auto         # 交互式生成工作流
```

---

## License

MIT

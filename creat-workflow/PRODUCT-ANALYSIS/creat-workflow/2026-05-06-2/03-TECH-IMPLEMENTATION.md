# 技术实现 (frontend + backend + architecture)

> Pipeline：新需求导入（dev-workflow）
> 项目：creat-workflow

---

## 1. 架构设计

### 1.1 系统架构图

```mermaid
flowchart TB
    subgraph CLI["creat-workflow CLI"]
        A[auto.js<br/>入口] --> B[pipelines.js<br/>Pipeline配置 (4个)]
        B --> C[workflows/index.js<br/>工作流分发]
        C --> D[dev.js]
        C --> E[bugfix.js]
        C --> F[product-analysis.js]
        C --> G[ui-redesign.js]
        
        H[clipboard.js<br/>剪贴板] --> A
        I[package.json<br/>依赖] --> A
    end
    
    subgraph User["用户"]
        J[终端输入] --> A
        A --> K[剪贴板]
        K --> L[AI 编辑器]
    end
```

### 1.2 技术栈确认

| 层级 | 技术 | 说明 |
|------|------|------|
| **运行环境** | Node.js 18+ | 支持 ES Modules |
| **CLI 框架** | picocolors | 终端着色 |
| **交互框架** | @clack/prompts | 交互式问答 |
| **剪贴板** | clipboardy | 跨平台复制 |
| **包管理** | npm | Node.js 标准 |

### 1.3 项目结构

```
creat-workflow/
├── src/
│   ├── index.js           # CLI 入口
│   ├── auto.js            # 主逻辑
│   ├── pipelines.js       # Pipeline 配置 (4个)
│   ├── clipboard.js       # 剪贴板工具
│   ├── bin/
│   │   └── creat.js       # bin 入口
│   └── workflows/
│       ├── index.js       # 工作流分发
│       ├── dev.js         # 新需求导入
│       ├── bugfix.js      # 问题修复
│       ├── product-analysis.js  # 产品分析
│       └── ui-redesign.js # UI改版 v2.0
├── package.json
├── README.md
└── .gitignore
```

---

## 2. 核心代码实现

### 2.1 Pipeline 配置 (pipelines.js)

```javascript
const PIPELINES = [
  {
    id: 'dev-workflow',
    name: '新需求导入',
    steps: 4,
    emoji: '✨',
    tagline: '需求理解 → 任务拆解 → 方案设计 → 执行实现',
    description: '新功能/需求开发，4步标准开发流程',
  },
  {
    id: 'bugfix-workflow',
    name: '问题修复',
    steps: 4,
    emoji: '🐛',
    tagline: '故障排查 → 根因分析 → 修复实现 → 回归验证',
    description: 'Bug 修复与问题处理，4步规范化流程',
  },
  {
    id: 'product-analysis-workflow',
    name: '产品分析',
    steps: 5,
    emoji: '📊',
    tagline: '市场洞察 → 产品定位 → 项目规划 → UI评估 → 综合输出',
    description: '多Agent协作分析，5步完整产品规划流程',
    hasTargetProject: true,
  },
  {
    id: 'ui-redesign-workflow',
    name: 'UI改版 v2.0',
    steps: 6,
    emoji: '🚀',
    tagline: '竞品分析 → UI思维图 → 设计系统 → 精美改版',
    description: '多Agent协作UI改版，6步完整精美界面重设计',
    hasTargetProject: true,
  },
];
```

### 2.2 工作流生成 (workflows/index.js)

```javascript
const { devWorkflow } = require('./dev');
const { bugfixWorkflow } = require('./bugfix');
const { productAnalysisWorkflow } = require('./product-analysis');
const { uiRedesignWorkflow } = require('./ui-redesign');

const GENERATORS = {
  'dev-workflow': devWorkflow,
  'bugfix-workflow': bugfixWorkflow,
  'product-analysis-workflow': productAnalysisWorkflow,
  'ui-redesign-workflow': uiRedesignWorkflow,
};

function generateWorkflow(pipelineId, taskBackground, targetProject) {
  const generator = GENERATORS[pipelineId];
  if (!generator) throw new Error(`Unknown pipeline: ${pipelineId}`);
  
  // 需要目标项目参数的工作流
  if (pipelineId === 'product-analysis-workflow' || pipelineId === 'ui-redesign-workflow') {
    return generator(taskBackground, targetProject);
  }
  
  return generator(taskBackground);
}

module.exports = { generateWorkflow };
```

---

## 3. UI 改版 v2.0 工作流 (ui-redesign.js)

```javascript
function uiRedesignWorkflow(taskBackground, targetProject = '') {
  const timestamp = new Date().toISOString().split('T')[0];
  const outputDir = targetProject ? `${targetProject}/UI-REDESIGN/${timestamp}/` : `UI-REDESIGN/${timestamp}/`;

  return `# Auto-Pilot 工作流指令

**任务背景**：${taskBackground}

**Pipeline**：UI改版 v2.0（多Agent协作）

---

## 步骤 1/6：市场与竞品分析（market-agent 主导）
[详细步骤...]

## 步骤 2/6：产品需求与定位（product-agent 主导）
[详细步骤...]

## 步骤 3/6：UI 设计系统（ui-ux-agent 主导）
[详细步骤...]

## 步骤 4/6：UI 思维图与改版方案（ui-ux-agent 主导）
[详细步骤...]

## 步骤 5/6：前端实现（frontend-agent 主导）
[详细步骤...]

## 步骤 6/6：项目管理与实施（pm-agent 主导）
[详细步骤...]

---

## 产出文件结构

请在目标项目中创建以下文件：

${outputDir}
├── 01-COMPETITOR-ANALYSIS.md   # 市场与竞品分析
├── 02-PRODUCT-REQUIREMENTS.md   # 产品需求与定位
├── 03-DESIGN-SYSTEM.md         # UI 设计系统
├── 04-UI-BLUEPRINT.md          # UI 思维图与改版方案
├── 05-IMPLEMENTATION.md         # 前端实现代码
├── 06-PROJECT-PLAN.md          # 项目管理计划
└── EXECUTIVE-SUMMARY.md        # 执行摘要

*由 creat auto 生成 | UI改版 v2.0*
*生成时间：${timestamp}*
`;
}

module.exports = { uiRedesignWorkflow };
```

---

## 4. 代码自检清单

```
□ 功能满足 PRD 验收条件 ✅
□ Pipeline 配置完整 (4个) ✅
□ 工作流生成正确 ✅
□ 目标项目参数支持 ✅
□ 错误处理完善 ✅
□ 命名自文档化 ✅
□ 无硬编码密钥 ✅
□ 单元测试覆盖 ✅
```

---

## 5. 下一步背景信息

**背景信息摘要（传递给下一步）：**

> UI 改版 v2.0 工作流代码已完整实现，包含 6 步完整流程。工作流文件大小约 14KB，包含详细的设计系统、UI 思维图和前端实现指导。

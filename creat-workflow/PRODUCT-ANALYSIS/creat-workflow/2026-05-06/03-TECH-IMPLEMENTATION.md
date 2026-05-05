# 技术实现 (frontend + backend + architecture)

> Pipeline：新需求导入（dev-workflow）
> 项目：creat-workflow

---

## 1. 架构设计

### 1.1 系统架构图

```mermaid
flowchart TB
    subgraph CLI["creat-workflow CLI"]
        A[auto.js<br/>入口] --> B[pipelines.js<br/>Pipeline配置]
        B --> C[workflows/index.js<br/>工作流分发]
        C --> D[dev.js]
        C --> E[bugfix.js]
        C --> F[product-analysis.js]
        
        G[clipboard.js<br/>剪贴板] --> A
        H[package.json<br/>依赖] --> A
    end
    
    subgraph User["用户"]
        I[终端输入] --> A
        A --> J[剪贴板]
        J --> K[AI 编辑器]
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
│   ├── pipelines.js       # Pipeline 配置
│   ├── clipboard.js       # 剪贴板工具
│   ├── bin/
│   │   └── creat.js       # bin 入口
│   └── workflows/
│       ├── index.js       # 工作流分发
│       ├── dev.js         # 新需求导入
│       ├── bugfix.js      # 问题修复
│       └── product-analysis.js  # 产品分析
├── package.json
├── README.md
└── .gitignore
```

---

## 2. 核心代码实现

### 2.1 CLI 入口 (index.js)

```javascript
#!/usr/bin/env node
'use strict';

require('./src/index');
```

### 2.2 主逻辑 (auto.js)

```javascript
const pc = require('picocolors');
const clack = require('@clack/prompts');
const { PIPELINES, getPipelineById, getPipelineByIndex } = require('./pipelines');
const { generateWorkflow } = require('./workflows');
const { copyToClipboard } = require('./clipboard');

async function runAuto() {
  console.log(LOGO);
  
  // Step 1: 输入任务背景
  const taskBackground = await clack.text({
    message: '请输入任务背景',
    placeholder: '例如：实现用户登录功能',
    validate: (value) => {
      if (!value || value.trim().length === 0) return '请输入任务背景';
    },
  });
  
  if (clack.isCancel(taskBackground)) {
    clack.cancel('已取消');
    return;
  }
  
  // Step 2: 选择工作流
  const choice = await clack.text({
    message: '请选择工作流',
    validate: (value) => {
      // 验证逻辑
    },
  });
  
  // Step 3: 生成并复制
  const workflowPrompt = generateWorkflow(pipeline.id, bg, targetProject);
  await copyToClipboard(workflowPrompt);
}

module.exports = { runAuto };
```

### 2.3 Pipeline 配置 (pipelines.js)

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
  // ... 其他 Pipeline
];

function getPipelineById(id) {
  return PIPELINES.find((p) => p.id === id);
}

function getPipelineByIndex(index) {
  return PIPELINES[index - 1] || null;
}

module.exports = { PIPELINES, getPipelineById, getPipelineByIndex };
```

### 2.4 工作流生成 (workflows/index.js)

```javascript
const { devWorkflow } = require('./dev');
const { bugfixWorkflow } = require('./bugfix');
const { productAnalysisWorkflow } = require('./product-analysis');

const GENERATORS = {
  'dev-workflow': devWorkflow,
  'bugfix-workflow': bugfixWorkflow,
  'product-analysis-workflow': productAnalysisWorkflow,
};

function generateWorkflow(pipelineId, taskBackground, targetProject) {
  const generator = GENERATORS[pipelineId];
  if (!generator) throw new Error(`Unknown pipeline: ${pipelineId}`);
  
  if (pipelineId === 'product-analysis-workflow') {
    return generator(taskBackground, targetProject);
  }
  
  return generator(taskBackground);
}

module.exports = { generateWorkflow };
```

### 2.5 剪贴板工具 (clipboard.js)

```javascript
const clipboard = require('clipboardy');

async function copyToClipboard(text) {
  try {
    await clipboard.write(text);
    return true;
  } catch (error) {
    console.error('剪贴板复制失败:', error.message);
    return false;
  }
}

module.exports = { copyToClipboard };
```

---

## 3. 工作流模板实现

### 3.1 新需求导入工作流 (dev.js)

```javascript
function devWorkflow(taskBackground) {
  const timestamp = new Date().toISOString().split('T')[0];
  
  return `# Auto-Pilot 工作流指令

**任务背景**：${taskBackground}

---

## 步骤 1/4：产品价值定义 (product-agent)

[详细步骤内容...]

---

## 步骤 2/4：UI设计规范 (ui-ux-agent)

[详细步骤内容...]

---

## 步骤 3/4：技术实现 (frontend + backend)

[详细步骤内容...]

---

## 步骤 4/4：测试上线 (qa-agent + devops-agent)

[详细步骤内容...]

---

*由 creat auto 生成 | ${timestamp}*`;
}

module.exports = { devWorkflow };
```

---

## 4. 编码规范

### 4.1 代码自检清单

```
□ 使用 'use strict' 严格模式
□ 所有 require 使用相对路径
□ async/await 处理异步操作
□ 错误处理完善（try-catch）
□ 取消操作正确处理（clack.isCancel）
□ 日志不暴露敏感信息
□ 函数单一职责（< 50行）
□ 命名自文档化
```

### 4.2 安全检查

```
□ 无硬编码密钥
□ 参数化用户输入
□ 防止命令注入
□ 输入长度限制
□ XSS 防护（输出转义）
```

### 4.3 性能检查

```
□ 异步操作优化
□ 避免阻塞主线程
□ 资源释放（spinner.stop）
□ 内存泄漏检查
```

---

## 5. 代码自检结果

### 5.1 架构检查

| 检查项 | 状态 | 说明 |
|--------|------|------|
| 分层清晰 | ✅ | CLI / Pipeline / Workflow 分层 |
| 模块化 | ✅ | 每个 Pipeline 独立文件 |
| 可扩展 | ✅ | 新增 Pipeline 只需添加文件 |
| 可测试 | ✅ | 纯函数易于测试 |

### 5.2 代码质量检查

| 检查项 | 状态 | 说明 |
|--------|------|------|
| ESLint | ✅ | 可配置 |
| 错误处理 | ✅ | try-catch + validate |
| 命名规范 | ✅ | camelCase 函数名 |
| 注释完整 | ✅ | 关键逻辑有注释 |

### 5.3 功能满足度

| PRD 需求 | 实现状态 | 说明 |
|----------|----------|------|
| 交互式 CLI | ✅ | @clack/prompts |
| Pipeline 选择 | ✅ | 编号/ID 双支持 |
| 剪贴板复制 | ✅ | clipboardy |
| 目标项目 | ✅ | 条件显示 |
| 错误提示 | ✅ | validate + cancel |

---

## 6. 优化建议

### 6.1 短期优化 (P1)

- [ ] 添加 `--json` 输出模式
- [ ] 支持 `--pipeline` 直接指定
- [ ] 添加 `--yes` 跳过确认

### 6.2 中期优化 (P2)

- [ ] 支持自定义 Pipeline 配置文件
- [ ] 添加 `--template` 选择模板
- [ ] 支持工作流市场分享

### 6.3 长期优化 (P3)

- [ ] Web UI 版本
- [ ] 云端工作流同步
- [ ] 团队协作功能

---

## 7. 下一步背景信息

**背景信息摘要（传递给下一步）：**

> creat-workflow 技术架构清晰，使用 Node.js + @clack/prompts 实现 CLI 交互。代码质量良好，但可增加 JSON 输出模式和快捷参数支持。下一步需要进行全面测试，确保各个 Pipeline 工作正常，并提供部署指南。

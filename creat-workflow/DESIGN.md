# creat-workflow 设计文档

## 1. 核心交互流程

```
$ creat auto

  ╭──────────────────────────────────────────────────╮
  │  creat auto  ·  AI Workflow Generator            │
  ╰──────────────────────────────────────────────────╯

  请输入任务背景（描述你想要完成的工作）:

  › 实现用户登录功能，支持手机号和邮箱登录

  ✓ 任务背景已记录

  选择工作流类型:

  ┌──────────────────────────────────────────────────┐
  │ 1. 🔨 开发工作流        dev-workflow              │
  │    需求理解 → 任务拆解 → 方案设计 → 执行实现      │
  ├──────────────────────────────────────────────────┤
  │ 2. 🚀 完整开发周期      full-dev-cycle            │
  │    需求 → 接口 → 方案 → 实现 → 审查 → 部署        │
  ├──────────────────────────────────────────────────┤
  │ 3. 🐛 问题修复          bugfix-workflow          │
  │    故障排查 → 根因分析 → 修复 → 回归验证          │
  ├──────────────────────────────────────────────────┤
  │ 4. 🔍 质量保障          quality-workflow          │
  │    代码审查 → 故障排查 → 缺陷管理                 │
  ├──────────────────────────────────────────────────┤
  │ 5. ✨ 新功能开发        new-feature               │
  │    PRD → 技术调研 → 接口设计 → 任务拆解 → 实现    │
  ├──────────────────────────────────────────────────┤
  │ 6. 📋 Spec规范          spec-workflow             │
  │    Spec提案 → 方案设计 → 任务拆解 → 实现 → 评审   │
  ├──────────────────────────────────────────────────┤
  │ 7. 🔐 安全审计          security-audit            │
  │    威胁建模 → 安全审查 → 修复 → 评审              │
  ├──────────────────────────────────────────────────┤
  │ 8. 📦 开源发布          open-source-release       │
  │    技术调研 → 代码审查 → 单元测试 → 部署上线      │
  ├──────────────────────────────────────────────────┤
  │ 9. 🔄 评审闭环          review-loop               │
  │    实现 → 审查 → 自动修复 → 测试 → 评审           │
  ├──────────────────────────────────────────────────┤
  │ 10. 🤝 售前工作流       presales-workflow         │
  │     竞品分析 → 售前方案 → PRD → 系统设计 → 任务  │
  ├──────────────────────────────────────────────────┤
  │ 11. 📱 产品管理         product-workflow           │
  │     需求理解 → PRD → 任务拆解 → 变更提案 → 跟踪   │
  ├──────────────────────────────────────────────────┤
  │ 12. 🧪 测试工作流       testing-workflow           │
  │     测试计划 → 用例编写 → 自动化 → 缺陷管理        │
  ├──────────────────────────────────────────────────┤
  │ 13. 🛠️ 运维工作流      ops-workflow               │
  │     运维手册 → 部署上线 → 可观测性 → 故障排查      │
  ├──────────────────────────────────────────────────┤
  │ 14. 📊 汇报工作流       reporting                  │
  │     进度跟踪 → 任务报告 → 周报生成                │
  ├──────────────────────────────────────────────────┤
  │ 15. ⚡ 故障响应        incident-response          │
  │     故障排查 → 技术调研 → 任务报告                │
  └──────────────────────────────────────────────────┘

  请输入选项编号 (1-15): 1

  ✓ 已选择：开发工作流 (dev-workflow)

  ✅ super 已生成：开发工作流（4步）已复制到剪贴板！
  粘贴到AI编辑器后，AI将自动执行所有步骤。

  💡 提示：按 Ctrl+V 粘贴到 AI 编辑器
```

## 2. 数据结构

```javascript
const PIPELINES = [
  { id: 'dev-workflow',           name: '开发工作流',       steps: 4, emoji: '🔨', icon: 'dev' },
  { id: 'full-dev-cycle',          name: '完整开发周期',     steps: 6, emoji: '🚀', icon: 'full' },
  { id: 'bugfix-workflow',         name: '问题修复',         steps: 4, emoji: '🐛', icon: 'bugfix' },
  { id: 'quality-workflow',        name: '质量保障',         steps: 3, emoji: '🔍', icon: 'quality' },
  { id: 'new-feature',             name: '新功能开发',       steps: 5, emoji: '✨', icon: 'feature' },
  { id: 'spec-workflow',           name: 'Spec规范',         steps: 5, emoji: '📋', icon: 'spec' },
  { id: 'security-audit',         name: '安全审计',         steps: 5, emoji: '🔐', icon: 'security' },
  { id: 'open-source-release',     name: '开源发布',         steps: 4, emoji: '📦', icon: 'release' },
  { id: 'review-loop',            name: '评审闭环',         steps: 5, emoji: '🔄', icon: 'review' },
  { id: 'presales-workflow',       name: '售前工作流',       steps: 5, emoji: '🤝', icon: 'presales' },
  { id: 'product-workflow',        name: '产品管理',         steps: 5, emoji: '📱', icon: 'product' },
  { id: 'testing-workflow',         name: '测试工作流',       steps: 4, emoji: '🧪', icon: 'testing' },
  { id: 'ops-workflow',             name: '运维工作流',       steps: 4, emoji: '🛠️', icon: 'ops' },
  { id: 'reporting',                name: '汇报工作流',       steps: 3, emoji: '📊', icon: 'reporting' },
  { id: 'incident-response',         name: '故障响应',         steps: 3, emoji: '⚡', icon: 'incident' },
];
```

## 3. 技术方案

- **CLI 框架**: Commander.js
- **交互提示**: @clack/prompts（支持空格选择、上下箭头、颜色输出）
- **剪贴板**: clipboardy + 系统原生（clip/pbcopy/xclip）
- **模板引擎**: ES6 模板字符串
- **工作流模板**: 独立 JS 模块，支持传参（任务背景、Pipeline ID、步骤数）

## 4. 文件结构

```
src/
├── auto.js              # 主交互流程
├── pipelines.js         # 15 个 Pipeline 定义数据
├── clipboard.js        # 跨平台剪贴板
└── workflows/
    ├── index.js        # 模板路由
    ├── dev.js          # 开发工作流
    ├── full.js         # 完整开发周期
    ├── bugfix.js       # 问题修复
    ├── quality.js      # 质量保障
    ├── feature.js      # 新功能
    ├── spec.js         # Spec规范
    ├── security.js     # 安全审计
    ├── release.js      # 开源发布
    ├── review.js       # 评审闭环
    ├── presales.js     # 售前
    ├── product.js      # 产品管理
    ├── testing.js      # 测试
    ├── ops.js          # 运维
    ├── reporting.js     # 汇报
    └── incident.js     # 故障响应
```

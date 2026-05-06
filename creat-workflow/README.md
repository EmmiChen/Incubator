# creat-workflow

🎯 AI Workflow Generator — 一键生成 AI 编辑器工作流指令

## 快速开始

```bash
# 交互式模式
creat auto

# 智能极速模式（自动匹配 Skills）
creat smart 实现用户登录功能

# 查看统计
creat stats
```

---

## ⚡ 6 个核心 Pipeline

| # | 工作流 | Pipeline ID | 步数 | 模式 | 适用场景 |
|---|--------|-------------|------|------|---------| 
| 1 | ⚡ **极速导入** | dev-workflow-v3 | 1步 | 极速 | 快速开发，Agent 协同 |
| 2 | ✨ 新需求导入 | dev-workflow | 4步 | 标准 | 详细需求分析 |
| 3 | 🔧 功能点实现 | bugfix-workflow | 4步 | 标准 | 功能实现与Bug修复 |
| 4 | 📊 产品分析 | product-analysis-workflow | 5步 | 分析 | 多Agent产品规划 |
| 5 | 🚀 UI改版 | ui-redesign-workflow | 6步 | 设计 | 竞品分析+UI改版 |
| 6 | 🧠 **智能模式** | smart | - | AI | 自动匹配 Skills |

---

## 🧠 Skill Engine v3.0

**智能加载 + 自动匹配 = 极速开发！**

```bash
# 基础用法
creat smart 实现电商购物车功能

# 指定匹配数量
creat smart --top 15 实现数据分析报表

# 快捷命令
creat s 用户管理模块
```

### 核心特性

| 特性 | 说明 |
|------|------|
| **智能匹配** | TF-IDF + Trie 混合算法 |
| **极速响应** | < 10ms 匹配 2000+ Skills |
| **自动加载** | 按需加载，无需手动指定 |
| **持续学习** | 从交互中优化匹配 |

---

## 🤖 Agent Skills 系统

**2084 个专业 Skills 武装 7 个 Agent！**

| Agent | Skills | 核心能力 |
|-------|--------|---------|
| **meta-agent** | 5个 | 智能加载、自动匹配、性能优化 |
| **requirement-agent** | 358个 | PRD生成、用户故事、竞品分析 |
| **design-agent** | 343个 | 架构设计、API设计、数据库设计 |
| **frontend-agent** | 340个 | React/Vue开发、样式开发 |
| **backend-agent** | 337个 | Node.js、Python、SQL优化 |
| **qa-agent** | 336个 | 单元测试、E2E测试、性能测试 |
| **devops-agent** | 339个 | CI/CD、Docker、监控 |

---

## 📁 项目结构

```
creat-workflow/
├── bin/
│   └── creat.js           # CLI 入口
├── src/
│   ├── auto.js            # 交互式工作流
│   ├── smart.js            # 智能工作流 ⭐NEW
│   ├── stats.js            # 统计模块 ⭐NEW
│   ├── skill-engine/       # Skill 引擎核心
│   │   ├── index.js        # 匹配算法
│   │   └── workflow-v3.js  # 工作流生成
│   └── workflows/          # 工作流模板
├── skills/
│   ├── meta/              # Meta Skills ⭐NEW
│   ├── requirement/        # 需求 Skills
│   ├── design/             # 设计 Skills
│   ├── frontend/           # 前端 Skills
│   ├── backend/            # 后端 Skills
│   ├── qa/                 # 测试 Skills
│   └── devops/             # 运维 Skills
└── README.md
```

---

## 🔧 安装

```bash
cd d:/AIProject/creat-workflow
npm install
npm link

# 验证安装
creat --version
```

---

## 📖 使用指南

### 交互式模式
```bash
creat auto
# 1. 输入任务背景
# 2. 选择工作流类型
# 3. 自动复制到剪贴板
```

### 智能极速模式
```bash
# 自动匹配相关 Skills
creat smart 实现微信登录功能

# 自定义参数
creat smart -t 15 实现实时聊天功能
```

---

## 🏗️ Skill Engine 架构

```
用户输入
    ↓
┌─────────────────────────────────────┐
│         Skill Engine v3.0            │
├─────────────────────────────────────┤
│  1. Trie 索引 (快速过滤)             │
│  2. TF-IDF 匹配 (语义分析)           │
│  3. 混合评分 (综合排序)              │
│  4. LRU 缓存 (性能优化)              │
└─────────────────────────────────────┘
    ↓
智能匹配 Top N Skills
    ↓
生成定制化工作流
```

---

## 📝 License

MIT | Made with ❤️ by EmmiChen

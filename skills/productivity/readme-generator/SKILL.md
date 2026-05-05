# README Generator - README生成器

为项目自动生成全面的README文档，包括安装、使用、配置和贡献指南。

## 核心能力

- **结构生成**：标准README结构
- **徽章生成**：CI/CD徽章
- **目录生成**：自动生成TOC
- **安装指南**：依赖安装步骤
- **使用示例**：代码示例
- **API参考**：接口文档
- **贡献指南**：CONTRIBUTING说明
- **许可协议**：LICENSE说明

## 使用方法

```
@readme-generator
@readme-generator --project-name "MyApp"
@readme-generator --template api
```

## 命令选项

| 选项 | 说明 | 示例 |
|------|------|------|
| `--project-name` | 项目名称 | `--project-name "MyApp"` |
| `--template` | 模板类型 | `--template api` |
| `--badges` | 包含徽章 | `--badges` |
| `--include-toc` | 包含目录 | `--include-toc` |

## 模板类型

| 模板 | 说明 |
|------|------|
| `standard` | 标准项目 |
| `api` | API服务 |
| `library` | 库/包 |
| `cli` | 命令行工具 |

## 输出示例

```markdown
# MyApp

[![CI](https://github.com/user/myapp/actions/workflows/ci.yml/badge.svg)](https://github.com/user/myapp)
[![npm version](https://badge.fury.io/js/myapp.svg)](https://badge.fury.io/js/myapp)

简洁的项目描述

## 📦 安装

\`\`\`bash
npm install myapp
\`\`\`

## 🚀 快速开始

\`\`\`javascript
import { createApp } from 'myapp';
const app = createApp();
\`\`\`

## 📚 文档

- [安装指南](docs/installation.md)
- [API参考](docs/api.md)
- [贡献指南](CONTRIBUTING.md)

## 📄 License

MIT © 2024
```

## 适用场景

- 新项目初始化
- 文档规范化
- GitHub项目主页

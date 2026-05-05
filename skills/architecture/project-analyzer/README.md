# Project Analyzer - 项目分析器

> 快速理解和分析软件项目代码库的智能工具

## 功能特性

### 🔍 核心技术检测
- **前端框架**: React、Vue、Angular、Svelte
- **后端框架**: Express、Koa、NestJS、Next.js
- **构建工具**: Vite、Webpack、esbuild
- **样式方案**: Tailwind CSS、Sass、Less、CSS Modules
- **状态管理**: Redux、Zustand、Pinia、Vuex
- **类型系统**: TypeScript、Flow

### 📁 目录结构分析
- 识别标准目录结构（src/components、routes、pages）
- 检测架构模式（MVC、组件化、微前端）
- 识别配置目录（config、utils、hooks、stores）

### ⚙️ 开发规范检测
- 代码规范工具（ESLint、Prettier）
- Git hooks 配置（Husky、lint-staged）
- 测试框架（Jest、Vitest、Testing Library）
- 包管理器（npm、yarn、pnpm）

### 🐳 部署配置检测
- Docker 配置
- CI/CD 流水线
- 环境变量配置
- 服务端渲染/静态导出

## 使用方式

### 在 CodeBuddy 中使用
```
@project-analyzer 分析项目路径
```

### 示例命令
```
@project-analyzer 分析 d:/AIProject/my-app
@project-analyzer 扫描 ./frontend
@project-analyzer 分析当前项目
```

## 输出示例

```markdown
# 📊 项目分析报告

## 项目概览
| 项目 | 值 |
|------|-----|
| 名称 | my-app |
| 语言 | TypeScript |
| 框架 | React 18 |
| 构建工具 | Vite |

## 🛠 技术栈
### 前端
- React 18.2.0
- React Router 6
- Ant Design 5

### 构建
- Vite 5.0
- TypeScript 5.3

## 📂 目录结构
```
src/
├── components/    # UI 组件
├── pages/          # 页面
├── hooks/          # 自定义 Hooks
├── stores/         # 状态管理
└── utils/          # 工具函数
```

## ⚡ 开发规范
- ✅ ESLint 已配置
- ✅ Prettier 已配置
- ✅ TypeScript 严格模式

## 📦 依赖统计
- 生产依赖: 23 个
- 开发依赖: 18 个
```

## 技术细节

### 检测规则库

| 类型 | 特征文件 | 检测标识 |
|------|----------|----------|
| React | package.json | "react" in dependencies |
| Vue | *.vue files | SFC 格式 |
| Next.js | next.config.js | "next" in dependencies |
| Tailwind | tailwind.config.* | @tailwindcss |
| Vite | vite.config.* | "vite" in dependencies |

### 性能目标
- 小型项目 (< 1000 文件): < 5 秒
- 中型项目 (< 5000 文件): < 15 秒
- 大型项目 (> 5000 文件): < 30 秒

## 扩展计划

- [ ] 支持 Python/Django/Flask 项目
- [ ] 支持 Java/Spring 项目
- [ ] 支持 Go 项目
- [ ] 生成依赖关系可视化图
- [ ] 输出 HTML 格式报告
- [ ] 支持增量分析

## 许可证

MIT License

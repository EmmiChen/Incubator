# 部署方案

> 项目：Skills Manager 重构
> 版本：v4.0
> 日期：2026-05-06

---

## 1. 部署概述

Skills Manager 前端应用采用静态部署方案，支持多种部署平台。

### 1.1 部署架构

```
┌──────────────────┐
│   Browser/User   │
└────────┬─────────┘
         │ HTTPS
         ▼
┌──────────────────┐
│   CDN/Static     │  ← Vercel / Netlify / GitHub Pages
│   Hosting        │
└────────┬─────────┘
         │ HTTPS
         ▼
┌──────────────────┐
│   Backend API    │  ← 可选：Express / Fastify
└──────────────────┘
```

---

## 2. 构建配置

### 2.1 构建命令

```bash
# 开发环境
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

### 2.2 环境变量

创建 `.env.production` 文件：

```env
VITE_API_BASE_URL=https://api.example.com
VITE_APP_TITLE=Skills Manager
```

### 2.3 构建产物

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── favicon.svg
```

---

## 3. 部署方案

### 3.1 Vercel（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel

# 生产部署
vercel --prod
```

**配置 `vercel.json`**：
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### 3.2 Netlify

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 部署
netlify deploy --prod --dir=dist
```

**配置 `netlify.toml`**：
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3.3 GitHub Pages

**配置 `package.json`**：
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

**配置 `.github/workflows/deploy.yml`**：
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 4. 回滚方案

### 4.1 Vercel 回滚

```bash
# 查看部署历史
vercel ls

# 回滚到指定版本
vercel rollback [deployment-url]
```

### 4.2 GitHub Pages 回滚

```bash
# 查看历史提交
git log --oneline

# 回滚到指定版本
git revert [commit-hash]
git push origin main
```

---

## 5. 监控配置

### 5.1 错误监控

建议集成以下服务：
- **Sentry**：前端错误监控
- **LogRocket**：用户会话回放

### 5.2 性能监控

- **Vercel Analytics**：内置性能监控
- **Google Analytics**：用户行为分析
- **Lighthouse CI**：持续性能检测

---

## 6. CI/CD 流程

### 6.1 GitHub Actions 工作流

```yaml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 7. 环境配置

### 7.1 开发环境

- API 地址：`http://localhost:3000`
- 端口：`5173` (Vite 默认)

### 7.2 预发布环境

- API 地址：`https://staging-api.example.com`
- 部署：每次 PR 合并到 develop 分支

### 7.3 生产环境

- API 地址：`https://api.example.com`
- 部署：每次 PR 合并到 main 分支

---

## 8. 故障排查

### 8.1 常见问题

| 问题 | 解决方案 |
|------|----------|
| 构建失败 | 检查 node 版本是否为 20.x |
| 静态资源 404 | 检查 base 配置和路径别名 |
| API 请求失败 | 检查环境变量和 CORS 配置 |

### 8.2 日志查看

```bash
# Vercel 日志
vercel logs [deployment-url]

# 本地预览日志
npm run preview
```

---

*文档版本：1.0 | 作者：PM-Agent 自动生成*

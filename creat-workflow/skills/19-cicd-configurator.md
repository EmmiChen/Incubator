# CI/CD配置器

> Agent: devops-agent

## 功能描述

生成 CI/CD 配置，支持 GitHub Actions、GitLab CI、Jenkins，实现自动化构建和部署。

## 使用场景

- 项目初始化 CI/CD
- 优化现有流水线
- 添加自动化测试

## 使用方法

```markdown
使用 CI/CD配置器 配置以下流水线：

项目类型：[前端/后端/全栈]
部署目标：[Vercel/AWS/Docker]
需要阶段：[构建/测试/部署]

请生成：
1. CI/CD 配置文件
2. 环境变量配置
3. 部署脚本
```

## 输出模板

### GitHub Actions
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    name: Test
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Test
        run: npm run test
      
      - name: Build
        run: npm run build
      
      - name: Upload artifacts
        uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist/

  deploy:
    name: Deploy
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Download artifacts
        uses: actions/download-artifact@v4
        with:
          name: dist
          path: dist/
      
      - name: Deploy to Server
        env:
          SSH_KEY: ${{ secrets.SSH_KEY }}
          SERVER_HOST: ${{ secrets.SERVER_HOST }}
        run: |
          echo "$SSH_KEY" > private_key
          chmod 600 private_key
          ssh -o StrictHostKeyChecking=no user@$SERVER_HOST "cd /app && ./deploy.sh"
```

### 部署脚本
```bash
#!/bin/bash
set -e

echo "开始部署..."

# 拉取最新代码
git pull origin main

# 安装依赖
npm ci

# 构建
npm run build

# 重启服务
pm2 restart app

# 检查健康状态
sleep 5
curl -f http://localhost:3000/health || exit 1

echo "部署完成!"
```

## 最佳实践

- 阶段清晰分离
- 依赖版本锁定
- secrets 安全管理
- 失败快速通知

## 相关 Skills

- Docker配置生成器
- 单元测试生成器

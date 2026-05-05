# Docker配置生成器

> Agent: devops-agent

## 功能描述

生成 Docker 配置，包括 Dockerfile、docker-compose.yml，支持多容器部署。

## 使用场景

- 项目容器化
- 本地开发环境
- 生产环境部署

## 使用方法

```markdown
使用 Docker配置生成器 配置以下服务：

项目类型：[Node.js/Python/前端]
需要服务：[应用/MySQL/Redis/Nginx]
环境：[开发/生产]

请生成：
1. Dockerfile
2. docker-compose.yml
3. .dockerignore
```

## 输出模板

### Dockerfile (Node.js)
```dockerfile
# 构建阶段
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# 运行阶段
FROM node:20-alpine AS runner

WORKDIR /app

# 创建非 root 用户
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 appuser

COPY --from=builder --chown=appuser:nodejs /app/dist ./dist
COPY --from=builder --chown=appuser:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:nodejs /app/package.json ./

USER appuser

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "dist/index.js"]
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  cache:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - app

volumes:
  postgres_data:
  redis_data:
```

### .dockerignore
```
node_modules
.git
.gitignore
.env*
*.md
dist
coverage
.vscode
.idea
```

## 最佳实践

- 多阶段构建减小镜像
- 使用非 root 用户
- 合理利用缓存
- 健康检查配置

## 相关 Skills

- CI/CD配置器
- 性能测试助手

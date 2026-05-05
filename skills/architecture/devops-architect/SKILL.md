# DevOps Architect - DevOps 架构师

专业的运维架构设计与实施技能，覆盖从开发到生产的完整交付链路。

## 核心能力

- **CI/CD 设计**：流水线模板、部署策略
- **容器化方案**：Dockerfile 最佳实践、K8s 部署
- **可观测性**：监控体系、告警规则、日志架构
- **基础设施即代码**：Terraform、Ansible 模板
- **安全加固**：镜像扫描、密钥管理、网络策略

## 使用方式

```
/devops-architect [选项]

选项：
  --cicd          设计 CI/CD 流水线
  --docker        设计 Docker 镜像
  --k8s           设计 Kubernetes 部署
  --monitor       设计监控告警体系
  --logging       设计日志架构
  --iac           设计 IaC 方案
```

## CI/CD 流水线模板

### GitOps 流程
```yaml
# GitLab CI 示例
stages:
  - build
  - test
  - security
  - deploy

build:
  stage: build
  script:
    - docker build -t $IMAGE:$CI_COMMIT_SHA .
  only:
    - main

test:
  stage: test
  script:
    - npm test
    - npm run lint

security:
  stage: security
  script:
    - trivy image $IMAGE:$CI_COMMIT_SHA

deploy:
  stage: deploy
  script:
    - kubectl set image deployment/$APP container=$IMAGE:$CI_COMMIT_SHA
  only:
    - main
```

## Docker 最佳实践

### 多阶段构建
```dockerfile
# 构建阶段
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# 运行阶段
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production && npm cache clean --force
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### 安全加固
- 最小化基础镜像
- 不使用 root 用户
- 只复制必要文件
- 敏感信息用构建参数

# ArgoCD Deployer - ArgoCD 部署工具

## 用途说明

ArgoCD Deployer 用于配置和管理 ArgoCD 应用，实现 GitOps 风格的持续部署。

## 核心能力

- **应用管理**：创建和管理 ArgoCD 应用
- **多集群支持**：管理多个 Kubernetes 集群
- **同步策略**：配置自动/手动同步
- **回滚支持**：支持版本回滚
- **健康检查**：应用健康状态监控

## 使用方式

```
请使用 argocd-deployer 创建部署
同步策略：[auto/manual]
集群：[local/remote]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| appName | string | 是 | - | 应用名称 |
| repoUrl | string | 是 | - | Git 仓库地址 |
| path | string | 否 | ./k8s | K8s 资源配置路径 |
| syncPolicy | string | 否 | manual | 同步策略 |

## 使用示例

```yaml
# 生成 ArgoCD 配置
import { ArgoCDDeployer } from 'argocd-deployer';

const deployer = new ArgoCDDeployer({
  server: 'https://argocd.example.com',
  token: process.env.ARGOCD_TOKEN
});

// 创建应用
await deployer.createApp({
  name: 'my-frontend',
  repoUrl: 'https://github.com/org/k8s-config',
  path: './apps/frontend',
  destination: {
    server: 'https://kubernetes.default.svc',
    namespace: 'production'
  },
  syncPolicy: {
    automated: {
      prune: true,
      selfHeal: true
    }
  }
});

// 配置健康检查
await deployer.setHealthCheck('my-frontend', {
  path: '/health',
  port: 8080
});

// 回滚到指定版本
await deployer.rollback('my-frontend', 'v1.2.3');
```

## 最佳实践

1. **分支策略**：使用分支区分环境
2. **渐进式部署**：结合 Argo Rollouts
3. **资源配额**：设置合理的资源限制
4. **多集群管理**：生产环境多集群部署
5. **监控集成**：与 Prometheus 集成

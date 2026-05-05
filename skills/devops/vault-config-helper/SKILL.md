# Vault Config Helper - HashiCorp Vault 配置助手

## 用途说明

Vault Config Helper 用于配置和管理 HashiCorp Vault，支持密钥管理、策略配置、认证方法设置等。

## 核心能力

- **密钥引擎**：配置 KV、Transit、Database 等引擎
- **认证方法**：配置 Kubernetes、AWS、AppRole 等
- **策略管理**：创建和管理 Vault 策略
- **密钥轮换**：自动轮换密钥
- **审计配置**：配置审计日志

## 使用方式

```
请使用 vault-config-helper 配置 Vault
部署模式：[dev/prod]
密钥引擎：[kv/transit/database]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| mode | string | 否 | dev | 部署模式 |
| address | string | 是 | - | Vault 地址 |
| authMethod | string | 否 | token | 认证方式 |

## 使用示例

```yaml
# 生成 Vault 配置
import { VaultConfig } from 'vault-config-helper';

const vault = new VaultConfig({
  address: 'https://vault.example.com',
  authMethod: 'kubernetes'
});

// 配置 KV v2 引擎
vault.addSecretsEngine({
  type: 'kv',
  version: 2,
  path: 'secret',
  maxVersions: 10
});

// 配置 Transit 引擎用于加密
vault.addSecretsEngine({
  type: 'transit',
  path: 'transit'
});

// 创建策略
vault.addPolicy('app-policy', `
path "secret/data/app/*" {
  capabilities = ["read", "list"]
}
path "transit/encrypt/*" {
  capabilities = ["update"]
}
`);

// 配置 Kubernetes 认证
vault.configureAuth('kubernetes', {
  kubernetesHost: 'https://kubernetes.default.svc',
  tokenReviewer: 'vault-reviewer',
  boundServiceAccounts: ['app-sa']
});

await vault.apply();
```

## 最佳实践

1. **最小权限**：遵循最小权限原则
2. **审计日志**：启用所有操作审计
3. **密钥轮换**：定期轮换密钥
4. **高可用**：生产环境使用集群模式
5. **网络隔离**：Vault 网络访问控制

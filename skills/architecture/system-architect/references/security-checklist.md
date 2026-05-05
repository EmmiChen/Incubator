# Security Checklist - 安全分析清单

## STRIDE 威胁模型

| 威胁 | 定义 | 典型攻击 | 缓解措施 |
|------|------|----------|----------|
| **S**poofing | 身份冒充 | 伪造身份登录 | 强认证、MFA、数字证书 |
| **T**ampering | 数据篡改 | 修改传输数据 | 完整性校验、数字签名、HTTPS |
| **R**epudiation | 否认操作 | 否认已执行的操作 | 审计日志、数字签名、NTP 同步 |
| **I**nformation Disclosure | 信息泄露 | 窃取敏感数据 | 加密、访问控制、脱敏 |
| **D**enial of Service | 服务拒绝 | 使服务不可用 | 限流、CDN、冗余、扩容 |
| **E**levation of Privilege | 权限提升 | 获得未授权权限 | 最小权限原则、RBAC、输入验证 |

## OWASP Top 10 (2021)

### A01: Broken Access Control
- [ ] 未授权访问防护
- [ ] 垂直越权检查
- [ ] 水平越权检查
- [ ] API 访问限制

### A02: Cryptographic Failures
- [ ] 敏感数据加密存储
- [ ] 传输层 TLS 加密
- [ ] 密钥管理规范
- [ ] 旧加密算法禁用

### A03: Injection
- [ ] SQL 注入防护
- [ ] XSS 防护
- [ ] 命令注入防护
- [ ] 参数化查询

### A04: Insecure Design
- [ ] 威胁建模
- [ ] 安全设计评审
- [ ] 速率限制
- [ ] 错误处理规范

### A05: Security Misconfiguration
- [ ] 默认配置修改
- [ ] 不必要功能禁用
- [ ] 安全头配置
- [ ] 错误信息脱敏

### A06: Vulnerable Components
- [ ] 依赖版本检查
- [ ] 组件漏洞扫描
- [ ] 最小化依赖
- [ ] 官方源验证

### A07: Authentication Failures
- [ ] 密码强度策略
- [ ] 账户锁定机制
- [ ] Session 管理
- [ ] MFA 启用

### A08: Software Integrity Failures
- [ ] 签名验证
- [ ] CI/CD 安全
- [ ] 第三方代码审查

### A09: Logging Failures
- [ ] 安全事件日志
- [ ] 日志完整性
- [ ] 日志监控告警

### A10: SSRF
- [ ] URL 验证
- [ ] 黑名单过滤
- [ ] 网络隔离

## 认证与授权检查

### 认证安全
| 检查项 | 要求 |
|--------|------|
| 密码存储 | bcrypt/argon2，salt 加盐 |
| 会话管理 | HttpOnly、Secure、SameSite Cookie |
| 登录限制 | 失败次数限制、验证码 |
| MFA | 支持 TOTP/Push 认证 |
| JWT | 短期 Token + Refresh Token |

### 授权安全
| 检查项 | 要求 |
|--------|------|
| 最小权限 | 按需授权 |
| RBAC | 角色-权限映射 |
| 资源隔离 | 多租户数据隔离 |
| API 鉴权 | 签名验证 |

## 数据安全

### 敏感数据识别
```yaml
PII:
  - 姓名、身份证号
  - 手机号、邮箱
  - 生物特征
  - 地址信息

金融:
  - 银行卡号
  - 支付密码
  - 交易记录

健康:
  - 病历信息
  - 体检数据
```

### 数据保护措施
- [ ] 敏感数据分类
- [ ] 脱敏规则定义
- [ ] 数据加密（AES-256）
- [ ] 密钥轮换机制
- [ ] 数据备份加密

## API 安全

| 检查项 | 措施 |
|--------|------|
| 认证 | API Key / OAuth2 / JWT |
| 授权 | Scope 级别控制 |
| 限流 | QPS 限制、熔断 |
| 输入验证 | Schema 验证 |
| 输出过滤 | 字段过滤、权限过滤 |
| 日志审计 | 请求日志记录 |

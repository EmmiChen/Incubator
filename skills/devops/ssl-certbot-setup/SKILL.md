# SSL Certbot Setup

SSL 证书自动化设置，使用 Let's Encrypt。

## 用途
- 自动申请SSL证书
- 配置自动续期
- 多域名支持
- Nginx/Apache配置

## 使用方法

### 1. 生成配置
```javascript
const certbot = new SSLCertbotSetup();

await certbot.configure({
  domain: 'example.com',
  webroot: '/var/www/html',
  email: 'admin@example.com',
  autoRenew: true
});
```

### 2. 生成 Nginx 配置
```javascript
const nginxConf = certbot.generateNginxConfig({
  domain: 'example.com',
  redirectHttp: true,
  hsts: true
});
```

## 证书管理

| 操作 | 命令 |
|------|------|
| 申请证书 | certbot --apache |
| 手动续期 | certbot renew |
| 查看证书 | certbot certificates |

## 触发关键词
- "SSL"
- "HTTPS"
- "certbot"
- "证书"

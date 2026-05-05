# Nginx Config Generator

Nginx 配置生成器，快速生成生产级 Nginx 配置。

## 用途
- 生成反向代理配置
- 配置负载均衡
- 设置缓存策略
- 安全加固配置

## 使用方法

### 1. 生成反向代理
```javascript
const generator = new NginxConfigGenerator();

const config = await generator.generateReverseProxy({
  domain: 'api.example.com',
  upstream: 'http://127.0.0.1:3000',
  ssl: true,
  cache: true
});
```

### 2. 生成负载均衡
```javascript
const lbConfig = generator.generateLoadBalancer({
  name: 'api-cluster',
  servers: [
    '192.168.1.10:8080',
    '192.168.1.11:8080'
  ],
  strategy: 'round_robin'
});
```

## 配置模板

| 模板 | 用途 |
|------|------|
| reverse_proxy | 反向代理 |
| load_balancer | 负载均衡 |
| static_server | 静态文件服务 |
| api_gateway | API网关 |

## 触发关键词
- "Nginx"
- "nginx"
- "反向代理"
- "负载均衡"

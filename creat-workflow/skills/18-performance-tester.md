# 性能测试助手

> Agent: qa-agent

## 功能描述

进行性能测试，评估系统负载能力，识别性能瓶颈。

## 使用场景

- 系统上线前性能验证
- 性能问题排查
- 容量规划

## 使用方法

```markdown
使用 性能测试助手 对以下接口进行测试：

测试目标：[接口/页面]
性能指标：[响应时间/并发量]
测试工具：[k6/Locust/ab]

请提供：
1. 测试脚本
2. 测试场景
3. 性能指标分析
4. 优化建议
```

## 输出模板

### k6 测试脚本
```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 },   // 预热
    { duration: '5m', target: 100 },   // 正常负载
    { duration: '2m', target: 200 },   // 峰值
    { duration: '5m', target: 200 },   // 高负载
    { duration: '2m', target: 0 },      // 冷却
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% 请求 < 500ms
    http_req_failed: ['rate<0.01'],   // 失败率 < 1%
  },
};

export default function () {
  const res = http.get('https://api.example.com/api/v1/items');
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  
  sleep(1);
}
```

### 性能指标报告

```markdown
## 性能测试报告

### 测试环境
- 机器：4核8G
- 网络：100Mbps
- 地区：上海

### 测试结果
| 指标 | 目标 | 实际 | 状态 |
|------|------|------|------|
| QPS | 1000 | 1200 | ✅ |
| 平均响应时间 | < 200ms | 150ms | ✅ |
| P99 响应时间 | < 500ms | 450ms | ✅ |
| 错误率 | < 1% | 0.1% | ✅ |
| CPU 使用率 | < 80% | 65% | ✅ |
| 内存使用率 | < 80% | 70% | ✅ |

### 性能曲线
[图表展示]

### 瓶颈分析
| 瓶颈 | 位置 | 影响 | 建议 |
|------|------|------|------|
| 数据库连接池 | 后端 | 响应时间波动 | 扩大连接池 |
```

## 最佳实践

- 从小流量开始压测
- 关注 P95/P99 指标
- 分析性能曲线
- 识别真实瓶颈

## 相关 Skills

- E2E测试编排器
- SQL查询优化器

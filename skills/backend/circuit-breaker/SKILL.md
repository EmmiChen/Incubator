# Circuit Breaker - 熔断器实现

## 用途说明

Circuit Breaker 用于实现熔断器模式，当服务调用失败率达到阈值时自动熔断，防止故障蔓延。

## 核心能力

- **状态转换**：Closed/Open/HalfOpen
- **失败计数**：统计失败请求数
- **自动恢复**：尝试恢复熔断的服务
- **降级处理**：熔断时返回降级结果
- **指标监控**：提供熔断状态指标

## 使用方式

```
请使用 circuit-breaker 实现熔断
失败阈值：[percentage]
恢复时间：[seconds]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| failureThreshold | number | 否 | 50 | 失败阈值百分比 |
| recoveryTimeout | number | 否 | 60 | 恢复超时（秒） |
| halfOpenRequests | number | 否 | 5 | 半开状态探测请求数 |

## 使用示例

```javascript
import { CircuitBreaker } from 'circuit-breaker';

const breaker = new CircuitBreaker({
  failureThreshold: 50,
  recoveryTimeout: 60,
  name: 'external-api'
});

// 包装函数调用
const result = await breaker.execute(async () => {
  return await callExternalAPI();
});

// 设置降级处理
breaker.fallback(() => ({ data: [], source: 'cache' }));

// 状态事件
breaker.on('open', () => console.log('Circuit opened'));
breaker.on('close', () => console.log('Circuit closed'));
```

## 最佳实践

1. **合理阈值**：根据业务设置失败阈值
2. **降级策略**：提供有意义的降级结果
3. **监控告警**：监控熔断状态变化
4. **超时控制**：配合请求超时使用
5. **隔离资源**：不同服务使用独立熔断器

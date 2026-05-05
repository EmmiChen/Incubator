# Agent Registry - Agent 注册中心

## 用途说明

Agent Registry 用于自动扫描和注册所有可用 Agents，维护 Agent 元信息，支持动态发现和负载均衡。

## 核心能力

- **自动扫描**：扫描 skills 目录发现 Agents
- **元信息管理**：维护 Agent 能力描述
- **健康检查**：监控 Agent 运行状态
- **负载均衡**：支持多 Agent 负载分配
- **动态注册**：支持运行时注册/注销

## 使用方式

```
请使用 agent-registry 扫描可用 Agents
扫描路径：[skills-dir]
健康检查：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| scanPath | string | 否 | ./skills | 扫描路径 |
| healthCheck | boolean | 否 | true | 启用健康检查 |
| interval | number | 否 | 30000 | 检查间隔（ms） |

## 使用示例

```javascript
import { AgentRegistry } from 'agent-registry';

const registry = new AgentRegistry({
  scanPath: './skills',
  healthCheck: true
});

// 启动注册中心
await registry.start();

// 获取所有 Agents
const agents = registry.listAgents();
console.log(`发现 ${agents.length} 个 Agents`);

// 按能力查找
const frontendAgents = registry.findByCapability('frontend');
const apiAgents = registry.findByCapability('api');

// 选择合适的 Agent
const agent = registry.select('frontend', {
  preferIdle: true,
  maxLoad: 0.8
});

// 注册新的 Agent
registry.register({
  id: 'custom-agent',
  name: 'CustomAgent',
  capabilities: ['custom', 'special'],
  endpoint: 'http://localhost:3001'
});

// 健康检查状态
const status = registry.getHealthStatus();
console.log('Agent 状态:', status);
```

## 最佳实践

1. **定期扫描**：定时扫描发现新 Agents
2. **健康监控**：及时发现异常的 Agent
3. **负载均衡**：合理分配任务避免过载
4. **降级策略**：Agent 不可用时的降级处理
5. **日志记录**：详细记录 Agent 调用日志

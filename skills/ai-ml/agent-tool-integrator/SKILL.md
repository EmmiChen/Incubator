# Agent Tool Integrator

Agent 工具集成器，为 AI Agent 集成外部工具。

## 用途
- 定义工具接口
- 工具注册管理
- 参数验证
- 结果格式化

## 使用方法

### 1. 定义工具
```javascript
const tool = {
  name: 'search',
  description: '搜索网络获取信息',
  parameters: {
    type: 'object',
    properties: {
      query: { type: 'string' }
    },
    required: ['query']
  },
  execute: async ({ query }) => {
    return await searchAPI(query);
  }
};
```

### 2. 注册工具
```javascript
const integrator = new AgentToolIntegrator();
integrator.register(tool);
```

### 3. 调用工具
```javascript
const result = await integrator.call('search', {
  query: '今天的天气'
});
```

## 工具类型

| 类型 | 说明 |
|------|------|
| function | 函数调用 |
| api | API调用 |
| search | 搜索工具 |
| calculator | 计算工具 |

## 触发关键词
- "tool use"
- "工具集成"
- "function calling"
- "agent工具"

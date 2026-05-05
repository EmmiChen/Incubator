# Function Calling Designer

函数调用设计器，设计和优化 LLM 函数调用。

## 用途
- 设计函数规范
- 优化参数描述
- 处理调用结果
- 错误恢复机制

## 使用方法

### 1. 设计函数
```javascript
const functionSpec = {
  name: 'get_weather',
  description: '获取指定城市的天气信息',
  parameters: {
    type: 'object',
    properties: {
      city: {
        type: 'string',
        description: '城市名称，如北京、上海'
      },
      unit: {
        type: 'string',
        enum: ['celsius', 'fahrenheit']
      }
    },
    required: ['city']
  }
};
```

### 2. 处理调用
```javascript
const handler = new FunctionCallingDesigner();

handler.onCall('get_weather', async (params) => {
  const weather = await weatherAPI(params.city);
  return { city: params.city, ...weather };
});
```

## 设计原则

| 原则 | 说明 |
|------|------|
| 清晰描述 | 参数描述要明确 |
| 类型安全 | 使用正确的类型 |
| 必填标记 | 必填参数要声明 |
| 枚举限制 | 有限选项用枚举 |

## 触发关键词
- "function calling"
- "函数调用"
- "tool design"
- "OpenAI function"

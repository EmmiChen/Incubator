# API Designer - API 接口设计器

## 用途说明

API Designer 用于设计和规范 RESTful API 接口，提供接口设计、文档生成、Mock 数据等能力。

## 核心能力

- **接口设计**：可视化的 API 设计
- **规范生成**：OpenAPI 3.0 规范
- **Mock 数据**：自动生成 Mock 服务
- **文档站点**：生成 API 文档站点
- **版本管理**：多版本 API 管理

## 使用方式

```
请使用 api-designer 设计 API
规范版本：[openapi3/swagger2]
格式：[yaml/json]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| specVersion | string | 否 | openapi3 | 规范版本 |
| title | string | 否 | API | API 标题 |
| version | string | 否 | 1.0.0 | API 版本 |

## 使用示例

```javascript
import { APIDesigner } from 'api-designer';

const designer = new APIDesigner({
  specVersion: 'openapi3',
  title: '用户服务 API',
  version: '1.0.0'
});

// 定义资源
designer.addResource('users', {
  description: '用户相关接口'
});

// 添加接口
designer.addEndpoint({
  method: 'GET',
  path: '/users',
  summary: '获取用户列表',
  parameters: [
    { name: 'page', in: 'query', schema: { type: 'integer' } },
    { name: 'pageSize', in: 'query', schema: { type: 'integer' } }
  ],
  responses: {
    '200': {
      description: '成功',
      content: {
        'application/json': {
          schema: { type: 'array', items: { $ref: '#/components/schemas/User' } }
        }
      }
    }
  }
});

// 定义 Schema
designer.addSchema('User', {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    name: { type: 'string' },
    email: { type: 'string', format: 'email' }
  }
});

// 生成规范
const spec = designer.generateSpec();
await designer.writeToFile('./openapi.yaml');

// 启动 Mock 服务
await designer.startMockServer(3000);
```

## 最佳实践

1. **RESTful 规范**：遵循 REST 设计原则
2. **版本控制**：URL 中包含版本号
3. **错误码规范**：统一的错误码规范
4. **文档完善**：详细的接口说明
5. **安全设计**：考虑认证和权限

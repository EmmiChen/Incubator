# API Doc Generator - API 文档生成器

## 用途说明

API Doc Generator 用于从代码注释或 OpenAPI 规范自动生成 API 文档，支持 Markdown、HTML 等多种格式。

## 核心能力

- **多框架支持**：Express、Koa、NestJS 等
- **规范生成**：OpenAPI/Swagger 规范
- **文档站点**：生成文档站点
- **交互测试**：支持在线调试 API
- **版本管理**：多版本 API 文档

## 使用方式

```
请使用 api-doc-generator 生成文档
框架：[express/koa/nestjs]
格式：[markdown/html/openapi]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | express | 框架类型 |
| outputFormat | string | 否 | markdown | 输出格式 |
| title | string | 否 | API 文档 | 文档标题 |

## 使用示例

```javascript
import { APIDocGenerator } from 'api-doc-generator';

const generator = new APIDocGenerator({
  framework: 'express',
  outputFormat: 'openapi',
  title: '用户服务 API'
});

// 从代码生成
await generator.scanRoutes('./src/routes');

// 自定义 API 文档
generator.addEndpoint({
  method: 'POST',
  path: '/users',
  summary: '创建用户',
  description: '创建新用户账号',
  parameters: [
    { name: 'body', in: 'body', schema: { type: 'object' } }
  ],
  responses: {
    '201': { description: '创建成功' },
    '400': { description: '参数错误' }
  }
});

// 生成文档
const docs = await generator.generate();
await generator.writeToFile('./docs/api.md');

// 生成交互式文档
await generator.generateSwaggerUI('./docs/swagger.html');
```

## 最佳实践

1. **注释规范**：使用 JSDoc 注释 API
2. **示例数据**：提供请求响应示例
3. **错误码文档**：详细说明错误码含义
4. **版本标注**：清晰标注 API 版本
5. **安全说明**：标注认证方式和权限

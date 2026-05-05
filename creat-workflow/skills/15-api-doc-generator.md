# API文档生成器

> Agent: backend-agent

## 功能描述

生成 API 文档，支持 Swagger/OpenAPI 格式，便于前后端协作和 API 管理。

## 使用场景

- API 开发完成后的文档编写
- 前后端接口对齐
- API 版本管理

## 使用方法

```markdown
使用 API文档生成器 为以下接口生成文档：

接口列表：
[接口1描述]
[接口2描述]

请生成：
1. OpenAPI 3.0 规范
2. Swagger UI 配置
3. 请求/响应示例
4. 错误码说明
```

## 输出模板

### OpenAPI 规范
```yaml
openapi: 3.0.3
info:
  title: My API
  description: API Documentation
  version: 1.0.0

servers:
  - url: https://api.example.com
    description: Production

paths:
  /api/v1/items:
    get:
      summary: 获取资源列表
      tags:
        - Items
      parameters:
        - name: page
          in: query
          schema:
            type: integer
            default: 1
          description: 页码
        - name: pageSize
          in: query
          schema:
            type: integer
            default: 20
          description: 每页数量
      responses:
        '200':
          description: 成功
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ItemList'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '500':
          $ref: '#/components/responses/InternalError'

components:
  schemas:
    Item:
      type: object
      properties:
        id:
          type: integer
        name:
          type: string
        description:
          type: string
    ItemList:
      type: object
      properties:
        items:
          type: array
          items:
            $ref: '#/components/schemas/Item'
        pagination:
          $ref: '#/components/schemas/Pagination'
  
  responses:
    Unauthorized:
      description: 未认证
    InternalError:
      description: 服务器错误
```

### Swagger UI 集成
```javascript
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
```

## 最佳实践

- 使用 OpenAPI 3.0 规范
- 请求/响应示例完整
- 错误码定义清晰
- 文档与代码同步

## 相关 Skills

- API设计师
- Node.js开发助手
- Python开发助手

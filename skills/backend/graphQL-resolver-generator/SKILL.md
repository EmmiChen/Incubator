# GraphQL Resolver Generator - GraphQL 解析器生成器

## 用途说明

GraphQL Resolver Generator 用于自动生成 GraphQL 的 resolver 函数，支持 Query、Mutation、Subscription 的自动生成。

## 核心能力

- **Schema 解析**：从 GraphQL Schema 自动生成
- **CRUD 生成**：自动生成增删改查 resolver
- **关系处理**：处理表关联和嵌套查询
- **分页支持**：生成 Relay 风格的分页
- **错误处理**：统一的错误处理逻辑

## 使用方式

```
请使用 graphQL-resolver-generator 生成 resolvers
Schema：[schema.graphql]
类型：[full/minimal]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| schemaPath | string | 是 | - | Schema 文件路径 |
| outputPath | string | 否 | ./resolvers | 输出路径 |
| type | string | 否 | full | 生成类型 |

## 使用示例

```javascript
import { generateResolvers } from 'graphQL-resolver-generator';

generateResolvers({
  schemaPath: './schema.graphql',
  outputPath: './src/resolvers',
  type: 'full',
  includePagination: true,
  includeOrdering: true
});
```

## 最佳实践

1. **性能优化**：避免 N+1 查询
2. **数据加载**：使用 DataLoader 批处理
3. **权限控制**：每个 resolver 添加权限检查
4. **验证输入**：参数验证和类型检查
5. **日志记录**：记录查询和错误

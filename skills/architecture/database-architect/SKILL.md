# Database Architect - 数据库架构师

## 用途说明

Database Architect 用于设计和优化数据库架构，支持关系型数据库、NoSQL 数据库的选择和设计。

## 核心能力

- **数据库选型**：根据场景推荐数据库
- **ER 图设计**：实体关系图设计
- **表结构设计**：DDL 语句生成
- **索引优化**：索引策略建议
- **分库分表**：水平/垂直分片设计

## 使用方式

```
请使用 database-architect 设计数据库
数据库类型：[mysql/postgresql/mongodb/redis]
规模：[small/medium/large]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| dbType | string | 是 | mysql | 数据库类型 |
| scale | string | 否 | medium | 规模 |
| normalization | boolean | 否 | true | 规范化设计 |

## 使用示例

```javascript
import { DatabaseArchitect } from 'database-architect';

const architect = new DatabaseArchitect({
  dbType: 'postgresql',
  scale: 'large',
  normalization: true
});

// 定义实体
architect.addEntity('User', {
  attributes: [
    { name: 'id', type: 'UUID', pk: true },
    { name: 'username', type: 'VARCHAR(50)', unique: true },
    { name: 'email', type: 'VARCHAR(100)', unique: true },
    { name: 'passwordHash', type: 'VARCHAR(255)' },
    { name: 'createdAt', type: 'TIMESTAMP', default: 'NOW()' }
  ],
  indexes: [
    { columns: ['email'], type: 'UNIQUE' },
    { columns: ['createdAt'] }
  ]
});

architect.addEntity('Order', {
  attributes: [
    { name: 'id', type: 'UUID', pk: true },
    { name: 'userId', type: 'UUID', fk: 'User.id' },
    { name: 'totalAmount', type: 'DECIMAL(10,2)' },
    { name: 'status', type: 'VARCHAR(20)' },
    { name: 'createdAt', type: 'TIMESTAMP' }
  ]
});

// 生成 ER 图
const erDiagram = architect.generateERDiagram('mermaid');
await architect.writeToFile('./er-diagram.md', erDiagram);

// 生成 DDL
const ddl = architect.generateDDL();
await architect.writeToFile('./schema.sql', ddl);

// 优化建议
const suggestions = architect.getOptimizationSuggestions();
console.log('优化建议:', suggestions);
```

## 最佳实践

1. **合理规范化**：避免过度规范化
2. **索引策略**：根据查询设计索引
3. **数据类型**：选择合适的数据类型
4. **扩展性**：考虑未来的扩展需求
5. **安全设计**：敏感数据加密存储

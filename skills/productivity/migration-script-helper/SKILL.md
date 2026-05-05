# Migration Script Helper - 迁移脚本助手

协助创建数据库迁移脚本、API版本迁移和框架升级路径，支持回滚。

## 核心能力

- **迁移规划**：制定迁移策略
- **Schema对比**：比较表结构差异
- **数据转换**：数据迁移逻辑
- **回滚脚本**：生成回滚代码
- **验证检查**：迁移前后校验
- **Dry Run**：预览模式

## 迁移类型

| 类型 | 说明 |
|------|------|
| `database` | SQL/NoSQL迁移 |
| `api` | API版本迁移 |
| `framework` | 框架升级 |
| `library` | 库升级 |

## 使用方法

```
@migration-script-helper --type database
@migration-script-helper --from v1 --to v2
```

## 输出示例

```sql
-- migration_001_add_users_table.sql

-- UP Migration
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- DOWN Migration (Rollback)
DROP TABLE users;
```

## Node.js 迁移示例

```javascript
// migrations/001_create_users.js
module.exports = {
  up: async (db) => {
    await db.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      )
    `);
  },
  
  down: async (db) => {
    await db.query('DROP TABLE users');
  }
};
```

## 适用场景

- 数据库Schema变更
- API版本升级
- 框架迁移
- 数据迁移

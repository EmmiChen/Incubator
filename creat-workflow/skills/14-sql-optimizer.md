# SQL查询优化器

> Agent: backend-agent

## 功能描述

分析和优化 SQL 查询，提升数据库性能。

## 使用场景

- 查询性能问题排查
- 慢查询优化
- 索引设计建议

## 使用方法

```markdown
使用 SQL查询优化器 优化以下查询：

原始 SQL：[SQL 语句]
数据库类型：[MySQL/PostgreSQL]
数据规模：[预估数据量]
性能问题：[描述问题]

请提供：
1. 问题分析
2. 优化建议
3. 优化后的 SQL
4. 索引建议
```

## 输出模板

### 问题分析
```markdown
## 查询分析

### 原查询
\`\`\`sql
SELECT * FROM orders o
JOIN users u ON o.user_id = u.id
WHERE o.status = 'pending'
ORDER BY o.created_at DESC
LIMIT 100;
\`\`\`

### 问题识别
| 问题 | 影响 | 严重度 |
|------|------|--------|
| SELECT * | 读取不必要字段 | 中 |
| 无 WHERE 索引 | 全表扫描 | 高 |
| JOIN 无索引 | Nested Loop 效率低 | 高 |
```

### 优化方案
```sql
-- 只查询需要的字段
SELECT 
    o.id, o.status, o.total, o.created_at,
    u.username, u.email
FROM orders o
INNER JOIN users u ON o.user_id = u.id
WHERE o.status = 'pending'
ORDER BY o.created_at DESC
LIMIT 100;
```

### 索引建议
```sql
-- 创建复合索引
CREATE INDEX idx_orders_status_created 
ON orders(status, created_at DESC);

-- 外键索引
CREATE INDEX idx_orders_user_id 
ON orders(user_id);
```

### 验证结果
| 指标 | 优化前 | 优化后 | 提升 |
|------|--------|--------|------|
| 执行时间 | 2.5s | 50ms | 50x |
| 扫描行数 | 100,000 | 100 | 1000x |

## 最佳实践

- 避免 SELECT *
- 使用合适的索引
- 控制 JOIN 数量
- 使用 EXPLAIN 分析

## 相关 Skills

- 数据库设计师
- Node.js开发助手
- Python开发助手

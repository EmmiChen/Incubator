# 数据库设计师

> Agent: design-agent

## 功能描述

设计数据库模型，输出 ER 图、表结构、索引设计和关系约束。

## 使用场景

- 项目启动阶段设计数据模型
- 新功能新增表结构
- 数据库优化重构

## 使用方法

```markdown
使用 数据库设计师 设计以下数据模型：

业务描述：[业务功能概述]
数据规模：[预估数据量级]
性能要求：[查询响应时间]

请输出：
1. ER 图
2. 表结构定义
3. 索引设计
4. 关系约束
5. 数据迁移脚本
```

## 输出模板

```markdown
## 数据库设计

### ER 图
\`\`\`
┌─────────────────┐     ┌─────────────────┐
│     User        │     │     Order       │
├─────────────────┤     ├─────────────────┤
│ id (PK)         │────<│ id (PK)         │
│ username         │     │ user_id (FK)    │
│ email            │     │ status          │
│ password_hash    │     │ total_amount    │
│ created_at       │     │ created_at      │
│ updated_at       │     │ updated_at      │
└─────────────────┘     └─────────────────┘
\`\`\`

### 表结构

#### users 表
\`\`\`sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    email VARCHAR(100) NOT NULL UNIQUE COMMENT '邮箱',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
\`\`\`

### 索引设计
| 表名 | 索引类型 | 字段 | 用途 |
|------|----------|------|------|
| users | UNIQUE | email | 唯一约束 |
| users | INDEX | username | 登录查询 |
| orders | INDEX | user_id | 用户订单查询 |
| orders | INDEX | created_at | 时间范围查询 |
```

## 最佳实践

- 主键使用自增 ID 或 UUID
- 字段命名统一规范
- 合理设计索引
- 预留扩展字段

## 相关 Skills

- 架构设计师
- SQL查询优化器

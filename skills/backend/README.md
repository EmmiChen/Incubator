# Backend Skills

后端开发相关的 Skills。

## Agent

本目录由 **backend-agent** 统一管理：

| 属性 | 值 |
|------|-----|
| **名称** | backend-agent |
| **角色** | 后端开发工程师 |
| **版本** | 1.0.0 |
| **上级管理** | pm-agent |

## 用途
- Node.js/Python/Go 等后端开发
- 数据库设计与优化
- RESTful API 设计
- 认证授权

## Skills 列表

| ID | 名称 | 名称(中文) | 描述 | 版本 |
|---|---|---|---|---|
| rest-api-generator | REST API Generator | REST API生成器 | 生成标准 RESTful API，包含控制器、服务和路由 | 1.0.0 |
| crud-service-generator | CRUD Service Generator | CRUD服务生成器 | 生成标准CRUD服务层，支持分页、过滤和软删除 | 1.0.0 |
| auth-jwt-implementation | JWT Authentication Implementation | JWT认证实现 | 完整的JWT认证系统，包含Token生成、验证和刷新机制 | 1.0.0 |
| database-migration-helper | Database Migration Helper | 数据库迁移助手 | 数据库迁移工作流支持，包含版本控制、回滚和数据种子生成 | 1.0.0 |
| middleware-builder | Middleware Builder | 中间件构建器 | 为 Express/Koa/Fastify 生成可复用中间件 | 1.0.0 |
| websocket-setup | WebSocket Setup | WebSocket设置 | 完整的WebSocket实现，包含连接管理、房间、心跳检测和断线重连 | 1.0.0 |
| rate-limiter-implementation | Rate Limiter Implementation | 限流器实现 | 多种限流算法实现：令牌桶、滑动窗口、固定窗口，支持Redis存储 | 1.0.0 |
| cache-strategy-designer | Cache Strategy Designer | 缓存策略设计 | 完整的缓存解决方案，支持多种模式、失效策略和分布式缓存 | 1.0.0 |
| logging-system-setup | Logging System Setup | 日志系统设置 | 企业级日志系统，支持结构化日志、多输出目标和ELK集成 | 1.0.0 |
| api-versioning-helper | API Versioning Helper | API版本管理 | 完整的API版本管理解决方案，支持多种版本策略 | 1.0.0 |
| validation-rules-generator | Validation Rules Generator | 验证规则生成 | 生成API输入验证规则，支持多种验证器和国际化错误消息 | 1.0.0 |
| error-handling-pattern | Error Handling Pattern | 错误处理模式 | 完整的错误处理系统，包含自定义错误类和标准化响应 | 1.0.0 |

## 快速开始

### 安装 Skills

这些 Skills 可以通过 skills-hatchery 工作流自动安装到项目中。

### 使用示例

```bash
# 生成 REST API
生成用户管理 REST API，包含增删改查接口

# 生成 CRUD 服务
生成产品 CRUD 服务，需要软删除功能

# 添加 JWT 认证
为项目添加 JWT 认证，需要 refresh token

# 数据库迁移
初始化数据库迁移，ORM 使用 Prisma

# 添加限流
为 API 添加限流，策略使用令牌桶
```

## 目录结构

```
backend/
├── rest-api-generator/          # REST API 生成器
├── crud-service-generator/      # CRUD 服务生成器
├── auth-jwt-implementation/     # JWT 认证实现
├── database-migration-helper/   # 数据库迁移助手
├── middleware-builder/          # 中间件构建器
├── websocket-setup/             # WebSocket 设置
├── rate-limiter-implementation/ # 限流器实现
├── cache-strategy-designer/     # 缓存策略设计
├── logging-system-setup/         # 日志系统设置
├── api-versioning-helper/       # API 版本管理
├── validation-rules-generator/   # 验证规则生成
└── error-handling-pattern/      # 错误处理模式
```

## 贡献

创建新的 Backend Skill 时，请确保包含：
- `SKILL.md` - 详细的使用文档
- `skill.toml` - 元数据配置
- `references/` - 参考文档（可选）

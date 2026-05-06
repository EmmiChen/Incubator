# Skills Manager Backend API

Node.js + Fastify + Prisma + PostgreSQL 后端服务

## 🚀 Quick Start

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env，修改 DATABASE_URL 和 JWT_SECRET
```

### 3. 初始化数据库

```bash
# 生成 Prisma Client
npm run db:generate

# 推送 schema 到数据库
npm run db:push

# 填充种子数据
npm run db:seed
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:8080/docs 查看 API 文档

## 📁 Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # 数据库 Schema
│   └── seed.ts           # 种子数据
├── src/
│   ├── index.ts          # 入口文件
│   ├── routes/           # API 路由
│   │   ├── skills.ts     # Skills 相关
│   │   ├── categories.ts # 分类相关
│   │   ├── auth.ts       # 认证相关
│   │   ├── tracking.ts   # 追踪相关
│   │   └── stats.ts      # 统计相关
│   └── utils/
│       └── prisma.ts     # Prisma 客户端
└── tests/               # 测试文件
```

## 📡 API Endpoints

### Skills

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/skills` | 获取 Skills 列表 |
| GET | `/api/v1/skills/:id` | 获取单个 Skill |

**Query Parameters:**
- `category` - 按分类筛选
- `search` - 搜索关键词
- `sort` - 排序字段 (installs/rating/name/createdAt)
- `order` - 排序方向 (asc/desc)
- `page` - 页码
- `limit` - 每页数量

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/categories` | 获取分类列表 |

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | 用户注册 |
| POST | `/api/v1/auth/login` | 用户登录 |
| GET | `/api/v1/auth/me` | 获取当前用户 |

### Tracking

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/tracking/track` | 记录使用事件 |
| GET | `/api/v1/tracking/stats` | 获取追踪统计 |
| GET | `/api/v1/tracking/events` | 获取事件列表 |

### Stats

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/stats` | 获取全局统计 |

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 运行生产版本 |
| `npm run db:generate` | 生成 Prisma Client |
| `npm run db:push` | 推送 Schema 到数据库 |
| `npm run db:migrate` | 运行数据库迁移 |
| `npm run db:seed` | 填充种子数据 |
| `npm run db:studio` | 打开 Prisma Studio |

## 🔐 Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL 数据库连接字符串 |
| `JWT_SECRET` | JWT 签名密钥 |
| `PORT` | 服务器端口 (默认 8080) |
| `NODE_ENV` | 运行环境 (development/production) |

## 📝 Demo Account

- Email: `demo@example.com`
- Password: `demo123`

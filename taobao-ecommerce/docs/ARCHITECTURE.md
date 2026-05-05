# 淘宝电商系统 - 技术方案设计

> **版本**: v1.0
> **创建时间**: 2026-05-05

---

## 一、技术选型

### 1.1 前端技术栈

| 技术 | 选择 | 理由 |
|------|------|------|
| 框架 | React 18 | 生态完善、社区活跃 |
| 语言 | TypeScript | 类型安全、更好的 IDE 支持 |
| UI 库 | Ant Design 5 | 组件丰富、阿里背书 |
| 状态管理 | Zustand | 轻量、简洁 |
| 路由 | React Router 6 | 官方推荐 |
| HTTP 客户端 | Axios | 功能完整、易于使用 |
| 构建工具 | Vite | 极速开发体验 |

### 1.2 后端技术栈

| 技术 | 选择 | 理由 |
|------|------|------|
| 运行环境 | Node.js 20 | LTS 版本、稳定 |
| 框架 | Express | 简洁、灵活、中间件丰富 |
| 语言 | TypeScript | 类型安全 |
| ORM | Prisma | 现代、易用、类型安全 |
| 数据库 | SQLite | 零配置、便于部署 |
| 认证 | JWT | 无状态、易于扩展 |
| 验证 | Zod | 类型安全的验证 |

---

## 二、系统架构

```mermaid
graph TB
    subgraph "客户端层"
        Browser[Browser]
        Mobile[Mobile App]
    end

    subgraph "前端层"
        React[React App]
        Router[React Router]
        Store[Zustand Store]
        API[Axios Client]
    end

    subgraph "后端层"
        Express[Express Server]
        Auth[JWT Auth]
        Routes[API Routes]
        Middleware[Middleware]
    end

    subgraph "数据层"
        Prisma[Prisma ORM]
        SQLite[(SQLite DB)]
        Redis[(Redis Cache)]
    end

    Browser --> React
    Mobile --> React
    React --> Router
    React --> Store
    React --> API
    API --> Express
    Express --> Auth
    Express --> Routes
    Express --> Middleware
    Routes --> Prisma
    Prisma --> SQLite
    Prisma --> Redis
```

---

## 三、数据模型

### 3.1 ER 图

```mermaid
erDiagram
    User ||--o{ Address : has
    User ||--o{ Order : places
    User ||--o{ CartItem : has
    User ||--o{ Favorite : has
    User ||--o{ Review : writes
    
    Order ||--o{ OrderItem : contains
    
    Product ||--o{ OrderItem : included
    Product ||--o{ CartItem : in
    Product ||--o{ Favorite : favorited
    Product ||--o{ Review : reviewed
    Product ||--o{ ProductImage : has
    Product ||--o{ ProductSku : has
    
    Category ||--o{ Product : contains
    Category ||--||--||{ Category : parent

    Shop ||--o{ Product : sells
    Shop ||--o{ Review : receives
```

### 3.2 数据表结构

#### Users 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | String | PK | UUID |
| username | String | Unique, NotNull | 用户名 |
| email | String | Unique, NotNull | 邮箱 |
| password | String | NotNull | 加密密码 |
| phone | String | | 手机号 |
| avatar | String | | 头像 URL |
| role | Enum | Default 'user' | 角色 |
| createdAt | DateTime | NotNull | 创建时间 |
| updatedAt | DateTime | NotNull | 更新时间 |

#### Products 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | String | PK | UUID |
| name | String | NotNull | 商品名称 |
| description | String | | 描述 |
| price | Decimal | NotNull | 单价 |
| originalPrice | Decimal | | 原价 |
| stock | Int | NotNull, Default 0 | 库存 |
| sales | Int | Default 0 | 销量 |
| rating | Decimal | Default 5 | 评分 |
| reviewCount | Int | Default 0 | 评价数 |
| images | Json | | 图片列表 |
| details | String | | 详情 |
| categoryId | String | FK | 分类 |
| shopId | String | FK | 店铺 |
| isActive | Boolean | Default true | 上架状态 |
| createdAt | DateTime | NotNull | 创建时间 |

#### Categories 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | String | PK | UUID |
| name | String | NotNull | 分类名 |
| icon | String | | 图标 |
| parentId | String | FK, Nullable | 父分类 |
| sort | Int | Default 0 | 排序 |
| isActive | Boolean | Default true | 启用状态 |

#### Orders 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | String | PK | UUID |
| orderNo | String | Unique | 订单号 |
| userId | String | FK | 用户 |
| totalAmount | Decimal | NotNull | 总金额 |
| status | Enum | NotNull | 状态 |
| addressId | String | FK | 收货地址 |
| remark | String | | 备注 |
| createdAt | DateTime | NotNull | 创建时间 |
| paidAt | DateTime | | 支付时间 |
| shippedAt | DateTime | | 发货时间 |
| deliveredAt | DateTime | | 收货时间 |

---

## 四、API 接口设计

### 4.1 认证接口

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### 4.2 商品接口

```
GET  /api/products              # 商品列表
GET  /api/products/:id          # 商品详情
GET  /api/products/search      # 搜索商品
GET  /api/products/recommend   # 推荐商品
```

### 4.3 分类接口

```
GET /api/categories             # 全部分类
GET /api/categories/:id         # 分类详情
GET /api/categories/:id/products # 分类商品
```

### 4.4 购物车接口

```
GET    /api/cart                # 获取购物车
POST   /api/cart                # 添加商品
PUT    /api/cart/:itemId        # 更新数量
DELETE /api/cart/:itemId        # 删除商品
```

### 4.5 订单接口

```
GET  /api/orders                # 订单列表
POST /api/orders                # 创建订单
GET  /api/orders/:id            # 订单详情
PUT  /api/orders/:id/status     # 更新状态
```

### 4.6 用户接口

```
GET  /api/users/profile          # 个人资料
PUT  /api/users/profile          # 更新资料
GET  /api/users/addresses        # 收货地址
POST /api/users/addresses        # 添加地址
PUT  /api/users/addresses/:id   # 更新地址
DELETE /api/users/addresses/:id # 删除地址
GET  /api/users/favorites        # 收藏列表
POST /api/users/favorites        # 添加收藏
DELETE /api/users/favorites/:id  # 取消收藏
```

### 4.7 统一响应格式

```typescript
// 成功响应
{
  "code": 200,
  "message": "success",
  "data": { ... }
}

// 错误响应
{
  "code": 400,
  "message": "错误信息",
  "data": null
}
```

### 4.8 错误码规范

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未登录 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

---

## 五、目录结构

```
taobao-ecommerce/
├── frontend/                    # 前端项目
│   ├── src/
│   │   ├── api/               # API 请求
│   │   ├── components/       # 公共组件
│   │   ├── pages/             # 页面组件
│   │   ├── stores/            # 状态管理
│   │   ├── types/             # TypeScript 类型
│   │   ├── utils/             # 工具函数
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                    # 后端项目
│   ├── src/
│   │   ├── controllers/       # 控制器
│   │   ├── middleware/        # 中间件
│   │   ├── routes/            # 路由
│   │   ├── services/          # 服务层
│   │   ├── prisma/            # Prisma 配置
│   │   ├── utils/             # 工具函数
│   │   └── app.ts
│   ├── package.json
│   └── tsconfig.json
│
└── shared/                     # 共享类型
    └── types/
```

---

## 六、ADR 决策记录

### ADR-001: 选择 SQLite 作为开发数据库

**背景**: 需要零配置、易于部署的数据库方案。

**决策**: 使用 SQLite 作为开发环境数据库。

**后果**:
- ✅ 零配置，开箱即用
- ✅ 便于版本控制（数据库文件）
- ✅ 性能足够开发测试使用
- ⚠️ 不适合高并发生产环境（需迁移 PostgreSQL）

### ADR-002: 选择 Zustand 作为状态管理

**背景**: 需要轻量、简洁的状态管理方案。

**决策**: 使用 Zustand 替代 Redux。

**后果**:
- ✅ API 简洁，学习成本低
- ✅ 性能优秀
- ✅ TypeScript 支持好
- ⚠️ 生态不如 Redux 丰富

### ADR-003: 使用 Prisma 作为 ORM

**背景**: 需要类型安全、现代化的数据库访问方案。

**决策**: 使用 Prisma ORM。

**后果**:
- ✅ 类型安全的数据库操作
- ✅ 简洁的 API
- ✅ 优秀的迁移工具
- ⚠️ 相对较新，社区资源较少

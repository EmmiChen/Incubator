# 技术设计方案

> 项目：Skills Manager 重构
> 版本：v4.0
> 日期：2026-05-06

---

## 1. 架构设计

### 1.1 系统架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                   React 18 + TypeScript              │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  │    │
│  │  │  Pages  │  │  Hooks  │  │ Stores  │  │   API   │  │    │
│  │  │  (9个)  │  │ (共享)  │  │ (4个)   │  │ Client  │  │    │
│  │  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘  │    │
│  │       └───────────┴───────────┴─────────────┘        │    │
│  └─────────────────────────────────────────────────────┘    │
│                           │                                  │
│                    ┌──────┴──────┐                          │
│                    │  Vite 5.0   │                          │
│                    └─────────────┘                          │
└────────────────────────────│────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                        Backend (可选)                        │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    Express / Fastify                 │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐              │    │
│  │  │ Routes  │  │  APIs   │  │  Auth   │              │    │
│  │  └─────────┘  └─────────┘  └─────────┘              │    │
│  └─────────────────────────────────────────────────────┘    │
│                           │                                  │
│                    ┌──────┴──────┐                          │
│                    │  PostgreSQL │                          │
│                    └─────────────┘                          │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 目录结构

```
src/
├── api/                    # API 层
│   ├── client.ts          # Axios 实例
│   ├── skills.ts          # Skills API
│   └── tracking.ts        # 追踪 API
├── components/            # 组件
│   ├── layout/            # 布局组件
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── skills/            # Skills 组件
│   │   └── SkillCard.tsx
│   ├── tracking/          # 追踪组件
│   │   ├── StatsCard.tsx
│   │   ├── UsageTrendChart.tsx
│   │   └── TopSkillsTable.tsx
│   └── ui/                # UI 组件
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       └── ...
├── hooks/                 # 自定义 Hooks
├── lib/                   # 工具库
│   ├── utils.ts           # 工具函数
│   └── toast.ts           # Toast 配置
├── pages/                 # 页面组件
│   ├── HomePage.tsx
│   ├── SkillsPage.tsx
│   ├── SkillDetailPage.tsx
│   ├── CategoriesPage.tsx
│   ├── LoginPage.tsx
│   ├── FavoritesPage.tsx
│   ├── TrackingPage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
├── stores/                # 状态管理
│   ├── authStore.ts       # 认证状态
│   ├── skillsStore.ts     # Skills 筛选状态
│   ├── trackingStore.ts   # 追踪状态
│   └── uiStore.ts         # UI 状态
├── types/                 # 类型定义
│   └── index.ts
├── App.tsx                # 根组件
└── main.tsx               # 入口文件
```

---

## 2. 数据模型

### 2.1 核心实体

```typescript
// Skill
interface Skill {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  author: string
  version: string
  installs: number
  rating: number
  createdAt: string
  updatedAt: string
  icon?: string
  readme?: string
}

// Category
interface Category {
  id: string
  name: string
  icon: string
  description: string
  color: string
}

// User
interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  favorites: string[]
  createdAt: string
}

// TrackingEvent
interface TrackingEvent {
  id: string
  skillId: string
  skillName: string
  userId: string
  timestamp: string
  duration: number
  success: boolean
  errorMessage?: string
}
```

### 2.2 Mock 数据策略

当前使用 Mock 数据，提供完整的假数据支持开发：
- `mockCategories`: 5 个分类
- `mockSkills`: 5 个 Skills
- `mockStats`: 统计数据

API 请求失败时自动降级到 Mock 数据。

---

## 3. 接口设计

### 3.1 API 端点

| 方法 | 端点 | 描述 | 参数 |
|------|------|------|------|
| GET | `/api/v1/skills` | 获取 Skills 列表 | category, search, sort, order, page, limit |
| GET | `/api/v1/skills/:id` | 获取 Skill 详情 | - |
| GET | `/api/v1/categories` | 获取分类列表 | - |
| GET | `/api/v1/stats` | 获取统计数据 | - |
| GET | `/api/v1/tracking` | 获取追踪数据 | userId, timeRange |
| POST | `/api/v1/tracking` | 记录追踪事件 | skillId, duration, success |

### 3.2 请求/响应示例

```typescript
// GET /api/v1/skills?category=AI/ML&sort=installs&order=desc&page=1&limit=12
// Response:
{
  "skills": [
    {
      "id": "1",
      "name": "ai-ml-agent",
      "description": "...",
      "category": "AI/ML",
      "tags": ["machine-learning", "automation"],
      "author": "AI Labs",
      "version": "2.1.0",
      "installs": 12350,
      "rating": 4.8
    }
  ],
  "total": 45
}
```

---

## 4. 鉴权方案

### 4.1 当前方案

使用 Zustand + localStorage 实现简单的客户端认证：
- 登录信息存储在 localStorage
- `isAuthenticated` 状态判断登录状态
- 路由守卫检查登录状态

### 4.2 未来升级

预留 JWT 认证接口：
- `POST /api/v1/auth/login` - 登录
- `POST /api/v1/auth/logout` - 登出
- `GET /api/v1/auth/me` - 获取当前用户

---

## 5. 组件设计

### 5.1 组件层级

```
App
├── ErrorBoundary
├── Header (布局)
│   ├── Logo
│   ├── NavLinks
│   └── ThemeToggle
├── main
│   └── Routes
│       ├── HomePage
│       ├── SkillsPage
│       │   ├── FilterBar
│       │   ├── SkillsGrid
│       │   └── SkillCard[]
│       ├── SkillDetailPage
│       │   ├── SkillHeader
│       │   ├── ReadmeContent
│       │   └── InstallCommand
│       └── ...
├── Footer (布局)
└── Toaster
```

### 5.2 设计系统规范

**Design System v3.0 规范**：

| 类别 | 值 |
|------|---|
| 圆角 | 卡片/容器: `rounded-2xl` |
| 背景 | 毛玻璃: `bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm` |
| 边框 | 半透明: `border-border/50` |
| 渐变 | 主色: `from-primary/5 via-purple-500/5 to-pink-500/5` |
| 阴影 | 卡片: `shadow-lg hover:shadow-xl` |
| 动画 | 入场: `animate-fade-in-up` |

---

## 6. 关键技术决策 (ADR)

### ADR-005: 使用 Mock 数据降级

**状态**：已通过
**决策**：API 请求失败时自动降级到 Mock 数据
**实现**：
```typescript
try {
  const response = await apiClient.get('/api/v1/skills')
  return response.data
} catch {
  return mockSkills // 降级到 Mock 数据
}
```

### ADR-006: 统一错误处理

**状态**：已通过
**决策**：使用 React Error Boundary + Toast 统一错误处理
**实现**：
- ErrorBoundary 组件捕获渲染错误
- Sonner Toast 显示错误信息
- API 层统一错误拦截

---

*文档版本：1.0 | 作者：PM-Agent 自动生成*

# Skills Manager v3.0 技术架构文档

> 基于 PRD v3.0 + Design System v1.0 的技术实现方案

## 目录

1. [技术栈概览](#1-技术栈概览)
2. [前端架构](#2-前端架构)
3. [后端架构](#3-后端架构)
4. [数据模型](#4-数据模型)
5. [API 设计](#5-api-设计)
6. [目录结构](#6-目录结构)
7. [实现计划](#7-实现计划)

---

## 1. 技术栈概览

### 1.1 技术选型

| 层级 | 技术 | 版本 | 说明 |
|------|------|------|------|
| **前端框架** | React | 18.x | UI 框架 |
| **构建工具** | Vite | 5.x | 快速构建 |
| **样式方案** | Tailwind CSS | 3.x | 原子化 CSS |
| **组件库** | Radix UI | - | 无头组件 |
| **状态管理** | Zustand | 4.x | 轻量状态 |
| **数据获取** | TanStack Query | 5.x | 数据缓存 |
| **路由** | React Router | 6.x | SPA 路由 |
| **图标** | Lucide React | - | 开源图标 |
| **类型** | TypeScript | 5.x | 类型安全 |

### 1.2 项目依赖

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "@tanstack/react-query": "^5.24.0",
    "zustand": "^4.5.0",
    "lucide-react": "^0.344.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.0",
    "vite": "^5.1.0"
  }
}
```

---

## 2. 前端架构

### 2.1 组件架构

```
src/
├── components/              # 组件目录
│   ├── ui/                  # 基础 UI 组件 (Radix)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── tabs.tsx
│   │   ├── select.tsx
│   │   └── skeleton.tsx
│   │
│   ├── layout/              # 布局组件
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── sidebar.tsx
│   │   └── container.tsx
│   │
│   ├── skills/              # Skills 业务组件
│   │   ├── skill-card.tsx
│   │   ├── skill-grid.tsx
│   │   ├── skill-filter.tsx
│   │   ├── skill-search.tsx
│   │   └── skill-detail.tsx
│   │
│   ├── categories/          # 分类组件
│   │   ├── category-card.tsx
│   │   └── category-grid.tsx
│   │
│   └── common/              # 通用组件
│       ├── empty-state.tsx
│       ├── loading-spinner.tsx
│       └── error-boundary.tsx
│
├── pages/                   # 页面组件
│   ├── home-page.tsx
│   ├── skills-page.tsx
│   ├── skill-detail-page.tsx
│   ├── categories-page.tsx
│   ├── favorites-page.tsx
│   ├── profile-page.tsx
│   ├── login-page.tsx
│   └── about-page.tsx
│
├── hooks/                   # 自定义 Hooks
│   ├── use-skills.ts
│   ├── use-categories.ts
│   ├── use-auth.ts
│   └── use-favorites.ts
│
├── stores/                  # Zustand 状态
│   ├── ui-store.ts          # UI 状态 (主题)
│   ├── auth-store.ts        # 认证状态
│   └── favorites-store.ts   # 收藏状态
│
├── api/                      # API 层
│   ├── client.ts            # Axios 实例
│   ├── skills.ts            # Skills API
│   ├── categories.ts        # 分类 API
│   └── auth.ts              # 认证 API
│
├── lib/                      # 工具函数
│   ├── utils.ts             # 通用工具
│   └── constants.ts         # 常量定义
│
├── types/                    # 类型定义
│   └── index.ts
│
└── styles/                   # 样式
    └── globals.css
```

### 2.2 状态管理策略

```typescript
// 状态分层
interface AppState {
  // UI 状态 (Zustand)
  ui: {
    theme: 'light' | 'dark'
    sidebarOpen: boolean
  }
  
  // 认证状态 (Zustand)
  auth: {
    user: User | null
    token: string | null
    isAuthenticated: boolean
  }
  
  // 收藏状态 (Zustand + LocalStorage)
  favorites: {
    ids: string[]
  }
  
  // Skills 数据 (TanStack Query)
  // 由 useQuery/useMutation 管理
}
```

### 2.3 数据获取策略

```typescript
// TanStack Query 配置
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 分钟
      gcTime: 10 * 60 * 1000,        // 10 分钟
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

// Skills 数据获取
export function useSkills(params: SkillsQuery) {
  return useQuery({
    queryKey: ['skills', params],
    queryFn: () => fetchSkills(params),
  })
}

// Skills 详情
export function useSkill(id: string) {
  return useQuery({
    queryKey: ['skill', id],
    queryFn: () => fetchSkillById(id),
    enabled: !!id,
  })
}

// 收藏操作
export function useToggleFavorite() {
  const { ids, add, remove } = useFavoritesStore()
  
  return useMutation({
    mutationFn: (skillId: string) => toggleFavorite(skillId),
    onMutate: async (skillId) => {
      if (ids.includes(skillId)) {
        remove(skillId)
      } else {
        add(skillId)
      }
    },
  })
}
```

---

## 3. 后端架构 (Mock)

### 3.1 Mock API 结构

```typescript
// api/client.ts
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // 统一错误处理
    return Promise.reject(error)
  }
)

// 请求拦截器 - 添加 Token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### 3.2 模拟数据结构

```typescript
// src/api/mock/data.ts

export const mockSkills: Skill[] = [
  {
    id: '1',
    name: 'code-review-assistant',
    displayName: 'Code Review Assistant',
    description: '智能代码审查助手，自动检测代码质量问题',
    category: 'ai-ml',
    tags: ['code-review', 'quality', 'security'],
    author: { id: '1', name: 'CodeBuddy', avatar: '...' },
    version: '1.0.0',
    installs: 15420,
    rating: 4.9,
    stars: 1250,
    readme: '# Code Review Assistant\n\n...',
    installCommand: 'npx skill-cli install code-review-assistant',
    createdAt: '2024-01-15',
    updatedAt: '2024-03-20',
  },
  // ... 更多 skills
]

export const mockCategories: Category[] = [
  { id: 'ai-ml', name: 'AI/ML', icon: '🤖', count: 13, color: 'blue' },
  { id: 'devops', name: 'DevOps', icon: '🚀', count: 13, color: 'green' },
  { id: 'frontend', name: 'Frontend', icon: '🎨', count: 12, color: 'purple' },
  { id: 'backend', name: 'Backend', icon: '⚙️', count: 12, color: 'orange' },
  { id: 'productivity', name: 'Productivity', icon: '⚡', count: 12, color: 'yellow' },
]

export const mockStats: Stats = {
  total: 85,
  categories: 9,
  developers: 24,
  recent: 12,
  popularTags: [
    { name: 'automation', count: 45 },
    { name: 'ai', count: 38 },
    { name: 'productivity', count: 32 },
  ],
}
```

---

## 4. 数据模型

### 4.1 核心类型

```typescript
// src/types/index.ts

// Skill 技能
interface Skill {
  id: string
  name: string                    // 唯一标识 slug
  displayName: string             // 显示名称
  description: string             // 简短描述
  
  // 分类
  category: string                // 分类 ID
  tags: string[]                  // 标签
  
  // 作者
  author: {
    id: string
    name: string
    avatar?: string
  }
  
  // 版本
  version: string
  versions?: Version[]
  
  // 统计
  installs: number               // 安装次数
  rating: number                 // 评分 (1-5)
  stars: number                  // 收藏数
  reviews?: number                // 评价数
  
  // 文档
  readme: string                 // Markdown 文档
  
  // 安装
  installCommand: string         // 安装命令
  
  // 关联
  relatedSkills?: string[]       // 相关 Skill IDs
  
  // 时间
  createdAt: string
  updatedAt: string
  publishedAt?: string
  
  // 状态
  isFeatured?: boolean            // 精选
  isOfficial?: boolean            // 官方
}

// Category 分类
interface Category {
  id: string
  name: string
  icon: string                   // Emoji
  description: string
  count: number                  // Skill 数量
  color: string                  // 渐变配色
}

// Stats 统计
interface Stats {
  total: number                  // 总数
  categories: number             // 分类数
  developers: number             // 开发者数
  recent: number                 // 本周新增
  popularTags: TagCount[]
  categoryStats: CategoryCount[]
}

// User 用户
interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  favorites: string[]            // 收藏的 Skill IDs
  createdAt: string
}

// Query 参数
interface SkillsQuery {
  category?: string
  search?: string
  tags?: string[]
  sort?: 'installs' | 'rating' | 'recent' | 'name'
  order?: 'asc' | 'desc'
  page?: number
  limit?: number
}
```

---

## 5. API 设计

### 5.1 API 端点

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/api/v1/skills` | 获取 Skills 列表 |
| GET | `/api/v1/skills/:id` | 获取 Skill 详情 |
| GET | `/api/v1/categories` | 获取分类列表 |
| GET | `/api/v1/stats` | 获取统计数据 |
| POST | `/api/v1/auth/login` | 用户登录 |
| POST | `/api/v1/auth/register` | 用户注册 |
| GET | `/api/v1/user/favorites` | 获取收藏列表 |
| POST | `/api/v1/user/favorites/:id` | 添加收藏 |
| DELETE | `/api/v1/user/favorites/:id` | 取消收藏 |

### 5.2 API 响应格式

```typescript
// 成功响应
interface ApiResponse<T> {
  code: number      // 0 表示成功
  data: T
  message?: string
}

// 分页响应
interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 错误响应
interface ApiError {
  code: number      // 非 0 表示错误
  message: string
  details?: any
}
```

---

## 6. 目录结构

### 6.1 完整目录

```
skills-manager/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/           # Radix UI 包装组件
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── select.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── container.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── skills/
│   │   │   ├── skill-card.tsx
│   │   │   ├── skill-grid.tsx
│   │   │   ├── skill-filter.tsx
│   │   │   ├── skill-search.tsx
│   │   │   ├── skill-detail.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── categories/
│   │   │   ├── category-card.tsx
│   │   │   ├── category-grid.tsx
│   │   │   └── index.ts
│   │   │
│   │   └── common/
│   │       ├── empty-state.tsx
│   │       ├── loading-spinner.tsx
│   │       ├── error-state.tsx
│   │       └── index.ts
│   │
│   ├── pages/
│   │   ├── home-page.tsx
│   │   ├── skills-page.tsx
│   │   ├── skill-detail-page.tsx
│   │   ├── categories-page.tsx
│   │   ├── favorites-page.tsx
│   │   ├── profile-page.tsx
│   │   ├── login-page.tsx
│   │   └── about-page.tsx
│   │
│   ├── hooks/
│   │   ├── use-skills.ts
│   │   ├── use-categories.ts
│   │   ├── use-auth.ts
│   │   ├── use-favorites.ts
│   │   └── index.ts
│   │
│   ├── stores/
│   │   ├── ui-store.ts
│   │   ├── auth-store.ts
│   │   ├── favorites-store.ts
│   │   └── index.ts
│   │
│   ├── api/
│   │   ├── client.ts
│   │   ├── skills.ts
│   │   ├── categories.ts
│   │   ├── auth.ts
│   │   ├── mock/
│   │   │   ├── data.ts
│   │   │   └── handlers.ts
│   │   └── index.ts
│   │
│   ├── lib/
│   │   ├── utils.ts        # cn() 等工具函数
│   │   ├── constants.ts     # 常量
│   │   └── index.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── styles/
│   │   └── globals.css     # Tailwind 入口
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 7. 实现计划

### 7.1 阶段一：基础建设

| 任务 | 优先级 | 状态 |
|------|--------|------|
| 配置 Tailwind CSS | P0 | ⏳ |
| 配置 TypeScript | P0 | ⏳ |
| 配置 Vite | P0 | ⏳ |
| 创建基础 UI 组件 | P0 | ⏳ |
| 配置 TanStack Query | P0 | ⏳ |
| 配置 Zustand | P1 | ⏳ |

### 7.2 阶段二：核心页面

| 任务 | 优先级 | 状态 |
|------|--------|------|
| 布局组件 (Header/Footer) | P0 | ⏳ |
| 首页 | P0 | ⏳ |
| Skills 浏览页 | P0 | ⏳ |
| Skill 详情页 | P0 | ⏳ |
| 分类页 | P1 | ⏳ |
| 搜索功能 | P1 | ⏳ |

### 7.3 阶段三：用户功能

| 任务 | 优先级 | 状态 |
|------|--------|------|
| 登录/注册页 | P1 | ⏳ |
| 收藏功能 | P1 | ⏳ |
| 个人中心 | P2 | ⏳ |
| 主题切换 | P2 | ⏳ |

### 7.4 阶段四：优化完善

| 任务 | 优先级 | 状态 |
|------|--------|------|
| 骨架屏加载 | P2 | ⏳ |
| 错误边界 | P2 | ⏳ |
| 空状态页面 | P2 | ⏳ |
| 动画优化 | P3 | ⏳ |
| SEO 优化 | P3 | ⏳ |

---

## 附录

- **文档版本**: v1.0
- **生成时间**: 2024
- **基于**: PRD v3.0 + Design System v1.0

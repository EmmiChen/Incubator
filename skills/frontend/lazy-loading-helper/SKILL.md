# Lazy Loading Helper - 懒加载辅助

全面的懒加载解决方案，支持组件懒加载、图片懒加载、路由懒加载、数据预取、骨架屏等技术，帮助优化应用性能和首屏加载速度。

## 核心能力

- **组件懒加载**：React.lazy / Vue Router 懒加载
- **图片懒加载**：Intersection Observer、Native loading="lazy"
- **路由懒加载**：代码分割、预加载策略
- **数据预取**：Prefetch、Preload
- **骨架屏**：Loading skeleton 组件
- **虚拟列表**：大列表渲染优化
- **预渲染指令**：Prerender、Nuxt SSR

## 使用方式

```
/lazy-loading-helper [选项]

选项：
  --framework    框架：react|vue|next|nuxt
  --type         类型：component|route|image|data|list
  --component    组件名称
  --strategy    加载策略：lazy| prefetch|eager
  --placeholder 生成骨架屏
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| type | string | 是 | - | 懒加载类型 |
| component | string | 否 | - | 组件名称 |
| strategy | string | 否 | lazy | 加载策略 |
| placeholder | boolean | 否 | true | 生成骨架屏 |
| threshold | number | 否 | 0.1 | 触发阈值 |
| dir | string | 否 | ./lazy | 输出目录 |

## 组件懒加载 (React)

```tsx
// Lazy Component
import { lazy, Suspense } from 'react';

// 基础懒加载
const HeavyComponent = lazy(() => import('./HeavyComponent'));

// 带超时的懒加载
const AsyncModal = lazy(() => 
  import('./Modal').then(m => ({ default: m.Modal }))
);

// 使用
function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HeavyComponent />
    </Suspense>
  );
}

// Suspense 边界配置
function App() {
  return (
    <ErrorBoundary fallback={<ErrorMessage />}>
      <Suspense fallback={<Skeleton />}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
```

## 路由懒加载 (React Router)

```tsx
// 路由配置
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// 懒加载路由
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Users = lazy(() => import('./pages/Users'));
const Analytics = lazy(() => import('./pages/Analytics'));

// 预加载策略
const prefetchDashboard = () => import('./pages/Dashboard');

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="settings/*" element={<Settings />} />
          <Route path="users/*" element={<Users />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
```

## 图片懒加载

```tsx
// 基础图片懒加载组件
import { useState, useEffect, useRef } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: ReactNode;
}

export function LazyImage({ src, alt, className, placeholder }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className={`lazy-image-container ${className}`}>
      {!isLoaded && (placeholder || <Skeleton className="image-skeleton" />)}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={isLoaded ? 'loaded' : 'loading'}
          onLoad={() => setIsLoaded(true)}
          style={{ opacity: isLoaded ? 1 : 0 }}
        />
      )}
    </div>
  );
}

// 使用 Native loading="lazy"
function SimpleImage({ src, alt }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" />;
}
```

## 虚拟列表 (React)

```tsx
// 虚拟滚动列表
import { useVirtualizer } from '@tanstack/react-virtual';

interface VirtualListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  estimatedItemSize?: number;
}

export function VirtualList<T>({ items, renderItem, estimatedItemSize = 50 }: VirtualListProps<T>) {
  const parentRef = useRef<HTMLDivElement>(null);
  
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimatedItemSize,
    overscan: 10, // 预渲染数量
  });

  return (
    <div
      ref={parentRef}
      style={{ height: '100vh', overflow: 'auto' }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => (
          <div
            key={virtualRow.index}
            style={{
              position: 'absolute',
              top: 0,
              transform: `translateY(${virtualRow.start}px)`,
            }}
          >
            {renderItem(items[virtualRow.index], virtualRow.index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// 使用
function LargeList() {
  const items = Array.from({ length: 10000 }, (_, i) => ({ id: i, name: `Item ${i}` }));
  
  return (
    <VirtualList
      items={items}
      renderItem={(item) => <div>{item.name}</div>}
    />
  );
}
```

## 骨架屏组件

```tsx
// Skeleton 组件
import './Skeleton.css';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: number | string;
  height?: number | string;
  animation?: 'pulse' | 'wave' | 'none';
  className?: string;
}

export function Skeleton({ variant = 'text', width, height, animation = 'pulse', className }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${variant} ${animation} ${className || ''}`}
      style={{ width, height }}
    />
  );
}

// 使用
function UserCardSkeleton() {
  return (
    <div className="card">
      <div className="card-header">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="header-text">
          <Skeleton width="60%" height={16} />
          <Skeleton width="40%" height={12} />
        </div>
      </div>
      <Skeleton variant="rectangular" height={100} />
      <Skeleton width="80%" />
      <Skeleton width="60%" />
    </div>
  );
}
```

## 数据预取

```tsx
// 预取工具
const prefetch = (url: string) => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'fetch';
  link.href = url;
  document.head.appendChild(link);
};

// 预取组件
function PrefetchLink({ to, children }) {
  const handleMouseEnter = () => {
    // 鼠标悬停时预取
    router.prefetch(to);
  };

  return (
    <Link to={to} onMouseEnter={handleMouseEnter}>
      {children}
    </Link>
  );
}

// Next.js 预取
import Link from 'next/link';

// 默认预取视口内链接
<Link href="/dashboard">Dashboard</Link>

// 禁用预取
<Link href="/dashboard" prefetch={false}>Dashboard</Link>
```

## Vue 路由懒加载

```typescript
// Vue Router 路由懒加载
const routes = [
  {
    path: '/',
    component: () => import('./components/Home.vue'),
  },
  {
    path: '/dashboard',
    component: () => import(/* webpackChunkName: "dashboard" */ './pages/Dashboard.vue'),
    children: [
      {
        path: '',
        component: () => import('./pages/DashboardOverview.vue'),
      },
      {
        path: 'analytics',
        component: () => import(/* webpackChunkName: "analytics" */ './pages/Analytics.vue'),
      },
    ],
  },
];

// 预加载策略
const router = createRouter({
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});
```

## 目录结构

```
lazy/
├── components/
│   ├── LazyImage.tsx
│   ├── LazyComponent.tsx
│   └── Skeleton.tsx
├── hooks/
│   ├── useIntersectionObserver.ts
│   ├── usePrefetch.ts
│   └── useVirtualList.ts
└── utils/
    └── preload.ts
```

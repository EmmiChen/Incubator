# React/Next.js 最佳实践 (Vercel React Best Practices)

## 用途说明
React 和 Next.js 性能优化与开发实践指南，涵盖 App Router、Server Components、流式渲染、ISR 增量静态生成等核心特性。

## 核心能力

### 1. React Server Components (RSC)

```tsx
// ✅ 服务端组件：读取数据库、访问文件系统
// app/products/page.tsx
import { db } from '@/lib/db';

// 默认是 Server Component
export default async function ProductsPage() {
  const products = await db.product.findMany({
    take: 20,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <h1>产品列表</h1>
      <div className="grid grid-cols-3 gap-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

// ✅ 客户端组件：需要交互
// 'use client'
// app/components/AddToCartButton.tsx
'use client';

import { useState } from 'react';

export function AddToCartButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        addToCart(productId);
        setAdded(true);
      }}
      className="btn-primary"
    >
      {added ? '已加入购物车 ✓' : '加入购物车'}
    </button>
  );
}
```

### 2. 流式渲染与 Suspense

```tsx
// app/dashboard/page.tsx
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <h1>仪表盘</h1>
      
      {/* 每个区块独立加载 */}
      <Suspense fallback={<StatsSkeleton />}>
        <StatsCards />
      </Suspense>
      
      <Suspense fallback={<ChartSkeleton />}>
        <SalesChart />
      </Suspense>
      
      <Suspense fallback={<TableSkeleton />}>
        <RecentOrders />
      </Suspense>
    </div>
  );
}

// 每个数据获取独立
async function StatsCards() {
  const stats = await fetchStats(); // 2s
  return <StatsDisplay data={stats} />;
}

async function SalesChart() {
  const data = await fetchSalesData(); // 3s
  return <Chart data={data} />;
}

async function RecentOrders() {
  const orders = await fetchOrders(); // 1s
  return <OrdersTable orders={orders} />;
}
```

### 3. ISR 增量静态生成

```tsx
// app/products/[slug]/page.tsx
interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const products = await db.product.findMany({
    select: { slug: true },
    take: 100,
  });

  return products.map(p => ({ slug: p.slug }));
}

// ISR：60秒后重新验证
export const revalidate = 60;

export default async function ProductPage({ params }: Props) {
  const product = await db.product.findUnique({
    where: { slug: params.slug },
    include: { reviews: true },
  });

  if (!product) notFound();

  return (
    <article>
      <ProductImage src={product.image} alt={product.name} />
      <ProductInfo product={product} />
      <ReviewSection reviews={product.reviews} />
    </article>
  );
}
```

### 4. 性能优化技巧

```tsx
// image 优化
import Image from 'next/image';

<Image
  src="/hero.webp"
  alt="Hero"
  width={1200}
  height={630}
  priority          // 首屏图片优先加载
  placeholder="blur" // 模糊占位
  blurDataURL="data:image/webp;base64,..."
/>

// link 预取优化
import Link from 'next/link';

<Link href="/products" prefetch={false}>
  产品列表
</Link>

// 动态导入
const DynamicChart = dynamic(() => import('@/components/Chart'), {
  loading: () => <ChartSkeleton />,
  ssr: false,  // 不需要SSR
});
```

## 使用方法
```
使用 vercel-react-best-practices 优化这个页面的加载性能。
帮我用 Server Components + Streaming 重构这个产品列表。
这个页面数据更新频繁，请配置合适的 ISR 策略。
```

## 最佳实践
1. **Server First**：尽可能使用 Server Components，只在必要时加 `'use client'`
2. **Suspense 边界**：为每个独立数据源设置 Suspense 边界
3. **合理 ISR**：根据数据更新频率设置 revalidate 时间
4. **图片优化**：总是用 `next/image`，配置合适的 sizes
5. **流式优先**：大数据页面用 Streaming 替代传统 SSR
6. **缓存策略**：利用 fetch 的 cache 和 next.revalidate 选项

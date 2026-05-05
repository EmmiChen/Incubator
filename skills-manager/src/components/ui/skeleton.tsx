import * as React from 'react'
import { cn } from '@/lib/utils'

// Skeleton 组件 - Design System v2.0
const Skeleton = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200',
        'dark:from-gray-800 dark:via-gray-700 dark:to-gray-800',
        'bg-[length:200%_100%]',
        className
      )}
      {...props}
    />
  )
}

// Skeleton Card - 模拟 Skill 卡片
const SkeletonCard = () => (
  <div className="rounded-xl border bg-card p-5 space-y-4">
    {/* 头部: 图标 + 标题 */}
    <div className="flex items-start gap-4">
      <Skeleton className="w-12 h-12 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
    
    {/* 描述 */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
    
    {/* 标签 */}
    <div className="flex gap-2">
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-6 w-14 rounded-full" />
    </div>
    
    {/* 底部: 统计 + 按钮 */}
    <div className="flex items-center justify-between pt-2 border-t">
      <div className="flex gap-4">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
      </div>
      <Skeleton className="h-8 w-20 rounded-lg" />
    </div>
  </div>
)

// Skeleton List - 骨架屏列表
const SkeletonList = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

// Skeleton Profile - 用户头像骨架
const SkeletonProfile = () => (
  <div className="flex items-center gap-4">
    <Skeleton className="w-12 h-12 rounded-full" />
    <div className="space-y-2">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-3 w-24" />
    </div>
  </div>
)

// Skeleton Stats - 统计卡片骨架
const SkeletonStats = ({ count = 4 }: { count?: number }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="rounded-xl border bg-card p-6 space-y-3">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-4 w-20" />
      </div>
    ))}
  </div>
)

// Skeleton Table - 表格骨架
const SkeletonTable = ({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) => (
  <div className="rounded-xl border bg-card overflow-hidden">
    {/* 表头 */}
    <div className="flex gap-4 p-4 border-b bg-muted/50">
      {Array.from({ length: cols }).map((_, i) => (
        <Skeleton key={i} className="h-4 flex-1" />
      ))}
    </div>
    
    {/* 表格行 */}
    {Array.from({ length: rows }).map((_, rowIndex) => (
      <div key={rowIndex} className="flex gap-4 p-4 border-b last:border-b-0">
        {Array.from({ length: cols }).map((_, colIndex) => (
          <Skeleton key={colIndex} className="h-4 flex-1" />
        ))}
      </div>
    ))}
  </div>
)

// Skeleton Avatar Stack - 头像堆叠骨架
const SkeletonAvatarStack = ({ count = 3 }: { count?: number }) => (
  <div className="flex -space-x-3">
    {Array.from({ length: count }).map((_, i) => (
      <Skeleton 
        key={i} 
        className="w-10 h-10 rounded-full border-2 border-background" 
      />
    ))}
  </div>
)

// 脉冲动画文本
const SkeletonText = ({ lines = 3 }: { lines?: number }) => (
  <div className="space-y-2">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton 
        key={i} 
        className={cn('h-4', i === lines - 1 ? 'w-4/5' : 'w-full')} 
      />
    ))}
  </div>
)

// Skeleton Detail - 详情页骨架屏
const SkeletonDetail = () => (
  <div className="space-y-6">
    {/* Breadcrumbs */}
    <div className="flex gap-2">
      <Skeleton className="h-5 w-16" />
      <Skeleton className="h-5 w-20" />
      <Skeleton className="h-5 w-32" />
    </div>
    
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* Header Card */}
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <Skeleton className="h-1.5 w-full rounded-full" />
          <div className="flex items-start gap-4">
            <Skeleton className="w-16 h-16 rounded-2xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-5 w-24" />
            </div>
            <Skeleton className="h-11 w-24 rounded-lg" />
          </div>
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-4/5" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
          <div className="flex gap-6">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-24" />
          </div>
        </div>
        
        {/* Tabs Content */}
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <div className="flex gap-4">
            <Skeleton className="h-10 w-24 rounded-lg" />
            <Skeleton className="h-10 w-24 rounded-lg" />
            <Skeleton className="h-10 w-24 rounded-lg" />
          </div>
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </div>
      
      {/* Sidebar */}
      <div className="space-y-6">
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
        <div className="rounded-xl border bg-card p-6 space-y-3">
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </div>
    </div>
  </div>
)

export { 
  Skeleton, 
  SkeletonCard, 
  SkeletonList, 
  SkeletonProfile, 
  SkeletonStats,
  SkeletonTable,
  SkeletonAvatarStack,
  SkeletonText,
  SkeletonDetail
}

import * as React from 'react'
import { cn } from '@/lib/utils'

// Card 组件 - Design System v2.0
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-xl border bg-card text-card-foreground shadow-card transition-all duration-300',
      'hover:shadow-card-hover hover:border-primary/20',
      'dark:bg-gray-900/50 dark:border-gray-800',
      className
    )}
    {...props}
  />
))
Card.displayName = 'Card'

// Card Header
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
))
CardHeader.displayName = 'CardHeader'

// Card Title
const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'text-xl font-semibold leading-none tracking-tight',
      className
    )}
    {...props}
  />
))
CardTitle.displayName = 'CardTitle'

// Card Description
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
))
CardDescription.displayName = 'CardDescription'

// Card Content
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
))
CardContent.displayName = 'CardContent'

// Card Footer
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
))
CardFooter.displayName = 'CardFooter'

// 玻璃态卡片
const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-xl border border-white/10 bg-white/60 dark:bg-gray-900/60',
      'backdrop-blur-xl shadow-glass',
      'transition-all duration-300',
      'hover:bg-white/80 dark:hover:bg-gray-900/80',
      className
    )}
    {...props}
  />
))
GlassCard.displayName = 'GlassCard'

// 悬停卡片 - 带边框发光效果
const HoverCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'relative rounded-xl bg-card overflow-hidden group',
      'transition-all duration-300',
      'hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10',
      className
    )}
    {...props}
  >
    {/* 悬停时显示的渐变边框 */}
    <div className={cn(
      'absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300',
      'bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/20',
      'group-hover:opacity-100'
    )} />
    
    {/* 主内容 */}
    <div className="relative z-10">
      {props.children}
    </div>
  </div>
))
HoverCard.displayName = 'HoverCard'

// 统计卡片
const StatCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    icon?: React.ReactNode
    trend?: { value: number; isPositive: boolean }
  }
>(({ className, icon, trend, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-xl border bg-card p-6',
      'transition-all duration-300',
      'hover:shadow-lg hover:border-primary/30',
      className
    )}
    {...props}
  >
    {icon && (
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
        {icon}
      </div>
    )}
    <div className="space-y-1">
      {children}
    </div>
    {trend && (
      <div className={cn(
        'text-sm font-medium mt-2',
        trend.isPositive ? 'text-emerald-500' : 'text-red-500'
      )}>
        {trend.isPositive ? '+' : ''}{trend.value}%
      </div>
    )}
  </div>
))
StatCard.displayName = 'StatCard'

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, GlassCard, HoverCard, StatCard }

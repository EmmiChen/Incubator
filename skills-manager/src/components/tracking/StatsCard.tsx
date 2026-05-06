import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

// ============================================
// 类型定义
// ============================================

interface StatsCardProps {
  icon: React.ReactNode
  value: number | string
  label: string
  trend?: {
    value: number
    direction: 'up' | 'down' | 'neutral'
  }
  color?: 'default' | 'success' | 'warning' | 'error' | 'info'
  format?: 'number' | 'percentage' | 'duration' | 'rating'
  className?: string
}

// ============================================
// 格式化函数
// ============================================

function formatValue(value: number | string, format?: string): string {
  if (typeof value === 'string') return value

  switch (format) {
    case 'percentage':
      return `${value.toFixed(1)}%`
    case 'duration':
      if (value < 1000) return `${value}ms`
      return `${(value / 1000).toFixed(1)}s`
    case 'rating':
      return value.toFixed(1)
    case 'number':
    default:
      return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value.toLocaleString()
  }
}

// ============================================
// 颜色映射 - Design System v3.0
// ============================================

const colorClasses = {
  default: {
    icon: 'bg-gradient-to-br from-primary/20 to-purple-500/20 text-primary',
    value: 'text-foreground',
  },
  success: {
    icon: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400',
    value: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    icon: 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400',
    value: 'text-amber-600 dark:text-amber-400',
  },
  error: {
    icon: 'bg-gradient-to-br from-red-500/20 to-pink-500/20 text-red-600 dark:text-red-400',
    value: 'text-red-600 dark:text-red-400',
  },
  info: {
    icon: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-blue-400',
    value: 'text-blue-600 dark:text-blue-400',
  },
}

// ============================================
// 组件实现 - Design System v3.0
// ============================================

export function StatsCard({
  icon,
  value,
  label,
  trend,
  color = 'default',
  format,
  className,
}: StatsCardProps) {
  const colors = colorClasses[color]
  const displayValue = formatValue(value, format)

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl',
        'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
        'border border-border/50',
        'p-6 transition-all duration-300',
        'hover:-translate-y-1 hover:shadow-xl',
        'animate-fade-in-up',
        className
      )}
    >
      {/* 背景装饰 */}
      <div className="absolute top-0 right-0 w-32 h-32 -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient-to-br from-primary/10 to-purple-500/10 blur-2xl" />

      <div className="relative">
        {/* 图标 - Design System v3.0 */}
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-lg', colors.icon)}>
          {icon}
        </div>

        {/* 数值 */}
        <div className="mb-1">
          <span className={cn('text-3xl font-bold tracking-tight bg-clip-text', colors.value)}>
            {displayValue}
          </span>
        </div>

        {/* 标签 */}
        <p className="text-sm text-muted-foreground">{label}</p>

        {/* 趋势指示 */}
        {trend && (
          <div className="mt-3 flex items-center gap-1">
            {trend.direction === 'up' && (
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            )}
            {trend.direction === 'down' && (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            {trend.direction === 'neutral' && (
              <Minus className="w-4 h-4 text-muted-foreground" />
            )}
            <span
              className={cn(
                'text-xs font-medium',
                trend.direction === 'up' && 'text-emerald-500',
                trend.direction === 'down' && 'text-red-500',
                trend.direction === 'neutral' && 'text-muted-foreground'
              )}
            >
              {trend.value > 0 ? '+' : ''}
              {trend.value.toFixed(1)}% vs 上周期
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatsCard

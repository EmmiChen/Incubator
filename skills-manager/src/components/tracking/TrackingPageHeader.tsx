import { cn } from '@/lib/utils'
import { TIME_RANGES } from '@/types'
import type { TimeRange } from '@/types'
import { Calendar, RefreshCw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

// ============================================
// 类型定义
// ============================================

interface TrackingPageHeaderProps {
  currentTimeRange: TimeRange
  onTimeRangeChange: (range: TimeRange) => void
  onRefresh: () => void
  isRefreshing?: boolean
}

// ============================================
// 组件实现 - Design System v3.0
// ============================================

export function TrackingPageHeader({
  currentTimeRange,
  onTimeRangeChange,
  onRefresh,
  isRefreshing,
}: TrackingPageHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-fade-in-up">
      {/* 标题 */}
      <div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border border-primary/20">
          <Sparkles className="w-4 h-4" />
          <span>追踪中心</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Skills <span className="gradient-text-brand">追踪</span>
        </h1>
        <p className="text-muted-foreground">
          追踪 AI Skills 的使用效果，持续优化工作流
        </p>
      </div>

      {/* 操作区域 */}
      <div className="flex items-center gap-3">
        {/* 时间范围选择 - Design System v3.0 */}
        <div className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-xl',
          'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
          'border border-border/50'
        )}>
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <div className="flex items-center gap-1">
            {TIME_RANGES.map((range) => (
              <button
                key={range.value}
                onClick={() => onTimeRangeChange(range.value)}
                className={cn(
                  'px-3 py-1 rounded-lg text-sm font-medium transition-all',
                  currentTimeRange === range.value
                    ? 'bg-gradient-to-r from-primary to-purple-500 text-white shadow-md'
                    : 'text-muted-foreground hover:bg-muted'
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* 刷新按钮 - Design System v3.0 */}
        <Button
          variant="outline"
          size="icon"
          onClick={onRefresh}
          disabled={isRefreshing}
          className={cn(
            'rounded-xl',
            'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
            'border border-border/50'
          )}
          title="刷新数据"
        >
          <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin')} />
        </Button>
      </div>
    </div>
  )
}

export default TrackingPageHeader

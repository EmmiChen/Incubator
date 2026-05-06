import { useEffect } from 'react'
import { Activity, Star, CheckCircle, Clock, Sparkles, ArrowRight, Info } from 'lucide-react'
import {
  StatsCard,
  UsageTrendChart,
  TopSkillsTable,
  TrackingPageHeader,
} from '@/components/tracking'
import {
  useTrackingStore,
  useTrackingSummary,
  useTrendData,
  useTopSkills,
} from '@/stores/trackingStore'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * 追踪页 - Design System v3.0
 * 
 * 布局:
 * 1. Header - 标题 + 时间范围选择 + 刷新
 * 2. Stats Cards - 统计数据卡片
 * 3. Trend Chart - 使用趋势图表
 * 4. Top Skills Table - Top Skills 排行
 * 5. Tips - 使用提示
 */
export function TrackingPage() {
  const { timeRange, isLoading, stats, setTimeRange, refresh } = useTrackingStore()
  const { totalCalls, avgSatisfaction, avgSuccessRate, avgResponseTime } = useTrackingSummary()
  const trendData = useTrendData()
  const topSkills = useTopSkills(10)

  // 初始加载
  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 显示加载状态
  if (isLoading && !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground">加载追踪数据...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
      
      {/* 装饰光斑 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative py-8">
        {/* 页面头部 */}
        <TrackingPageHeader
          currentTimeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          onRefresh={refresh}
          isRefreshing={isLoading}
        />

        {/* 统计卡片网格 - Design System v3.0 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* 总调用次数 */}
          <StatsCard
            icon={<Activity className="w-6 h-6" />}
            value={totalCalls}
            label="总调用次数"
            trend={{ value: 12.5, direction: 'up' }}
            color="info"
            format="number"
          />

          {/* 平均满意度 */}
          <StatsCard
            icon={<Star className="w-6 h-6" />}
            value={avgSatisfaction}
            label="平均满意度"
            trend={{ value: 2.1, direction: 'up' }}
            color="success"
            format="rating"
          />

          {/* 成功率 */}
          <StatsCard
            icon={<CheckCircle className="w-6 h-6" />}
            value={avgSuccessRate}
            label="平均成功率"
            trend={{ value: 0.3, direction: 'neutral' }}
            color="success"
            format="percentage"
          />

          {/* 平均响应时间 */}
          <StatsCard
            icon={<Clock className="w-6 h-6" />}
            value={avgResponseTime}
            label="平均响应时间"
            trend={{ value: -8.2, direction: 'up' }}
            color="warning"
            format="duration"
          />
        </div>

        {/* 趋势图表 - Design System v3.0 */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <UsageTrendChart data={trendData} height={280} />
        </div>

        {/* Top Skills 排行 */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <TopSkillsTable skills={topSkills} />
        </div>

        {/* 底部说明 - Design System v3.0 */}
        <div className={cn(
          'p-8 rounded-2xl',
          'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
          'border border-border/50',
          'animate-fade-in-up'
        )} style={{ animationDelay: '400ms' }}>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                如何追踪 Skills 效果？
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>
                    <strong className="text-foreground">自动追踪</strong>：当 AI Agent 调用任何 Skill 时，系统会自动记录使用事件
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>
                    <strong className="text-foreground">手动反馈</strong>：你可以在 Skill 详情页对每次使用效果进行评分
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>
                    <strong className="text-foreground">趋势分析</strong>：通过时间筛选查看不同周期的使用趋势和效果变化
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>
                    <strong className="text-foreground">优化建议</strong>：根据数据分析结果，你可以了解哪些 Skills 最适合特定任务
                  </span>
                </li>
              </ul>
              <div className="mt-6">
                <Link to="/skills">
                  <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
                    开始使用 Skills
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackingPage

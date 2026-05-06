import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import type { TrendDataPoint } from '@/types'

// ============================================
// 类型定义
// ============================================

interface UsageTrendChartProps {
  data: TrendDataPoint[]
  height?: number
  className?: string
}

// ============================================
// 工具函数
// ============================================

function calculatePath(points: { x: number; y: number }[], height: number, padding: number): string {
  if (points.length === 0) return ''

  const maxY = Math.max(...points.map((p) => p.y))
  const minY = Math.min(...points.map((p) => p.y))
  const range = maxY - minY || 1

  const scaledPoints = points.map((point) => ({
    x: point.x,
    y: padding + ((maxY - point.y) / range) * (height - padding * 2),
  }))

  // 构建 SVG 路径
  const pathData = scaledPoints
    .map((point, i) => (i === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`))
    .join(' ')

  // 构建填充区域
  const fillPath = [
    ...scaledPoints.map((point, i) => (i === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`)),
    `L ${scaledPoints[scaledPoints.length - 1].x} ${height}`,
    `L ${scaledPoints[0].x} ${height}`,
    'Z',
  ].join(' ')

  return `${pathData} ${fillPath}`
}

// ============================================
// 组件实现
// ============================================

export function UsageTrendChart({ data, height = 200, className }: UsageTrendChartProps) {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return null

    const width = 100 // 百分比宽度
    const padding = 20
    const pointWidth = width / (data.length - 1 || 1)

    const points = data.map((item, index) => ({
      x: index * pointWidth,
      y: item.value,
      date: item.date,
    }))

    const path = calculatePath(points, height, padding)

    return { points, path, width }
  }, [data, height])

  if (!chartData || data.length === 0) {
    return (
      <div className={cn('flex items-center justify-center bg-slate-50 dark:bg-gray-800/50 rounded-xl', className)}>
        <p className="text-sm text-slate-400">暂无数据</p>
      </div>
    )
  }

  const { points, width, height: chartHeight } = chartData

  return (
    <div className={cn('relative rounded-xl bg-white dark:bg-gray-800 p-4 border border-slate-200 dark:border-gray-700', className)}>
      {/* 标题 */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">使用趋势</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">近 30 天调用次数</p>
      </div>

      {/* 图表 */}
      <div className="relative" style={{ height }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            {/* 渐变填充 */}
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--chart-color, #3b82f6)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--chart-color, #3b82f6)" stopOpacity="0.02" />
            </linearGradient>
            {/* 线条渐变 */}
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>

          {/* 填充区域 */}
          <path
            d={calculatePath(points, height, 20)}
            fill="url(#areaGradient)"
            className="transition-all duration-300"
          />

          {/* 线条 */}
          <path
            d={points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ')}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* 数据点 */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="2"
              fill="#3b82f6"
              className="transition-all duration-200 hover:r-3"
            />
          ))}
        </svg>

        {/* Y 轴标签 */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-400 -translate-x-12">
          <span>{Math.max(...data.map((d) => d.value))}</span>
          <span>{Math.round((Math.max(...data.map((d) => d.value)) + Math.min(...data.map((d) => d.value))) / 2)}</span>
          <span>{Math.min(...data.map((d) => d.value))}</span>
        </div>
      </div>

      {/* X 轴标签 */}
      <div className="mt-2 flex justify-between text-xs text-slate-400">
        <span>{data[0]?.date}</span>
        <span>{data[Math.floor(data.length / 2)]?.date}</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>

      {/* 统计摘要 */}
      <div className="mt-4 flex items-center gap-6 text-sm">
        <div>
          <span className="text-slate-500 dark:text-slate-400">最高: </span>
          <span className="font-medium text-slate-900 dark:text-white">
            {Math.max(...data.map((d) => d.value))}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">平均: </span>
          <span className="font-medium text-slate-900 dark:text-white">
            {Math.round(data.reduce((acc, d) => acc + d.value, 0) / data.length)}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">最低: </span>
          <span className="font-medium text-slate-900 dark:text-white">
            {Math.min(...data.map((d) => d.value))}
          </span>
        </div>
      </div>
    </div>
  )
}

export default UsageTrendChart

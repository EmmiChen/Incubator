import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TrackingEvent, TrackingStats, TimeRange } from '@/types'
import { fetchTrackingStats, fetchTrackingEvents, trackSkillUsage as apiTrackUsage } from '@/api/tracking'

// ============================================
// Store 状态接口
// ============================================

interface TrackingState {
  // 数据状态
  stats: TrackingStats | null
  events: TrackingEvent[]
  isLoading: boolean
  error: string | null

  // 筛选状态
  timeRange: TimeRange
  selectedSkillId: string | null

  // 分页
  currentPage: number
  pageSize: number
  totalEvents: number

  // Actions
  fetchStats: () => Promise<void>
  fetchEvents: () => Promise<void>
  trackUsage: (event: Omit<TrackingEvent, 'id' | 'timestamp'>) => Promise<void>
  setTimeRange: (range: TimeRange) => void
  setSelectedSkill: (skillId: string | null) => void
  setPage: (page: number) => void
  clearData: () => void
  refresh: () => Promise<void>
}

// ============================================
// Store 实现
// ============================================

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      // 初始状态
      stats: null,
      events: [],
      isLoading: false,
      error: null,
      timeRange: '7d',
      selectedSkillId: null,
      currentPage: 1,
      pageSize: 20,
      totalEvents: 0,

      // 获取统计数据
      fetchStats: async () => {
        const { timeRange } = get()
        set({ isLoading: true, error: null })
        try {
          const stats = await fetchTrackingStats(timeRange)
          set({ stats, isLoading: false })
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '获取统计数据失败',
            isLoading: false,
          })
        }
      },

      // 获取事件列表
      fetchEvents: async () => {
        const { currentPage, pageSize, selectedSkillId } = get()
        set({ isLoading: true, error: null })
        try {
          const result = await fetchTrackingEvents({
            page: currentPage,
            limit: pageSize,
            skillId: selectedSkillId || undefined,
          })
          set({
            events: result.events,
            totalEvents: result.total,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '获取事件列表失败',
            isLoading: false,
          })
        }
      },

      // 追踪 Skill 使用
      trackUsage: async (eventData) => {
        try {
          const event = await apiTrackUsage(eventData)
          const { events } = get()
          set({ events: [event, ...events].slice(0, 100) })
        } catch (error) {
          console.error('Failed to track usage:', error)
        }
      },

      // 设置时间范围
      setTimeRange: (range) => {
        set({ timeRange: range, currentPage: 1 })
        get().fetchStats()
      },

      // 设置选中的 Skill
      setSelectedSkill: (skillId) => {
        set({ selectedSkillId: skillId, currentPage: 1 })
        get().fetchEvents()
      },

      // 设置页码
      setPage: (page) => {
        set({ currentPage: page })
        get().fetchEvents()
      },

      // 清除数据
      clearData: () => {
        set({
          stats: null,
          events: [],
          currentPage: 1,
          totalEvents: 0,
        })
      },

      // 刷新数据
      refresh: async () => {
        set({ isLoading: true })
        await Promise.all([get().fetchStats(), get().fetchEvents()])
        set({ isLoading: false })
      },
    }),
    {
      name: 'skillmanager:tracking:store',
      partialize: (state) => ({
        timeRange: state.timeRange,
      }),
    }
  )
)

// ============================================
// 辅助 Hooks
// ============================================

/** 统计数据摘要 Hook */
export function useTrackingSummary() {
  const { stats, isLoading } = useTrackingStore()

  return {
    totalCalls: stats?.totalCalls ?? 0,
    avgSatisfaction: stats?.avgSatisfaction ?? 0,
    avgSuccessRate: stats?.avgSuccessRate ?? 0,
    avgResponseTime: stats?.avgResponseTime ?? 0,
    isLoading,
  }
}

/** 趋势数据 Hook */
export function useTrendData() {
  const { stats } = useTrackingStore()
  return stats?.trendData ?? []
}

/** Top Skills 排行 Hook */
export function useTopSkills(limit: number = 10) {
  const { stats } = useTrackingStore()
  return stats?.topSkills?.slice(0, limit) ?? []
}

/** 分类分布 Hook */
export function useCategoryDistribution() {
  const { stats } = useTrackingStore()
  return stats?.categoryDistribution ?? []
}

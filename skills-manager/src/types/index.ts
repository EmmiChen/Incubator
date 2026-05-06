export interface Category {
  id: string
  name: string
  icon: string
  description: string
  color: string
  _count?: { skills: number }
}

// 兼容后端返回的嵌套结构
export interface Skill {
  id: string
  name: string
  description: string
  categoryId?: string
  category?: string | Category
  tags?: Tag[] | string[]
  author: string
  version: string
  installs: number
  rating: number
  createdAt: string
  updatedAt: string
  icon?: string
  readme?: string
}

export interface Tag {
  id: string
  name: string
}

// 兼容前端使用的扁平结构
export interface FlatSkill {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  author: string
  version: string
  installs: number
  rating: number
  createdAt: string
  updatedAt: string
  icon?: string
  readme?: string
}

export interface Stats {
  total: number
  categories: number
  developers: number
  recent: number
  popularTags: { name: string; count: number }[]
  categoryStats: { category: string; count: number }[]
}

export interface ApiResponse<T> {
  code: number
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  favorites: string[]
  createdAt: string
}

export type SortOption = 'installs' | 'rating' | 'recent' | 'name'
export type SortOrder = 'asc' | 'desc'

export interface FilterState {
  category: string | null
  tags: string[]
  search: string
  sort: SortOption
  order: SortOrder
}

// ============================================
// Skills 追踪功能类型定义
// ============================================

/** 追踪事件类型 */
export interface TrackingEvent {
  id: string
  skillId: string
  skillName: string
  agentId?: string
  userId: string
  timestamp: string
  duration: number
  success: boolean
  errorMessage?: string
  context: TrackingContext
  feedback?: TrackingFeedback
}

/** 追踪上下文 */
export interface TrackingContext {
  taskType: string
  inputTokens: number
  outputTokens: number
}

/** 追踪反馈 */
export interface TrackingFeedback {
  rating: number
  comment?: string
}

/** 统计数据卡片 */
export interface StatsCardData {
  label: string
  value: number | string
  icon: React.ReactNode
  trend?: {
    value: number
    direction: 'up' | 'down' | 'neutral'
  }
  color?: 'default' | 'success' | 'warning' | 'error' | 'info'
}

/** 趋势数据点 */
export interface TrendDataPoint {
  date: string
  value: number
  label?: string
}

/** Skill 使用排行 */
export interface SkillUsageRank {
  rank: number
  skillId: string
  skillName: string
  category: string
  callCount: number
  successRate: number
  avgRating: number
  totalDuration: number
}

/** 追踪统计数据 */
export interface TrackingStats {
  totalCalls: number
  avgSatisfaction: number
  avgSuccessRate: number
  avgResponseTime: number
  trendData: TrendDataPoint[]
  topSkills: SkillUsageRank[]
  categoryDistribution: { category: string; count: number; percentage: number }[]
}

/** 时间范围选项 */
export type TimeRange = 'today' | '7d' | '30d' | '90d' | 'all'

/** 时间范围配置 */
export interface TimeRangeConfig {
  label: string
  value: TimeRange
  days: number
}

export const TIME_RANGES: TimeRangeConfig[] = [
  { label: '今天', value: 'today', days: 1 },
  { label: '最近7天', value: '7d', days: 7 },
  { label: '最近30天', value: '30d', days: 30 },
  { label: '最近90天', value: '90d', days: 90 },
  { label: '全部', value: 'all', days: 365 },
]

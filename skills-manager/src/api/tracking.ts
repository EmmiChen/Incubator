import type { TrackingEvent, TrackingStats, SkillUsageRank, TrendDataPoint } from '@/types'

// ============================================
// 存储键名
// ============================================
const STORAGE_KEYS = {
  TRACKING_EVENTS: 'skillmanager:tracking:events',
  TRACKING_STATS: 'skillmanager:tracking:stats',
  CACHE_VERSION: 'skillmanager:tracking:cache:v1',
}

// ============================================
// Mock 数据生成
// ============================================

/** 生成模拟追踪数据 */
function generateMockStats(): TrackingStats {
  const skills = [
    { id: '1', name: 'frontend-agent', category: 'frontend' },
    { id: '2', name: 'ai-ml-agent', category: 'ai-ml' },
    { id: '3', name: 'devops-agent', category: 'devops' },
    { id: '4', name: 'backend-agent', category: 'backend' },
    { id: '5', name: 'code-review-assistant', category: 'productivity' },
    { id: '6', name: 'git-assistant', category: 'productivity' },
    { id: '7', name: 'test-generator', category: 'productivity' },
    { id: '8', name: 'docker-helper', category: 'devops' },
  ]

  // 生成趋势数据
  const trendData: TrendDataPoint[] = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    trendData.push({
      date: date.toISOString().split('T')[0],
      value: Math.floor(Math.random() * 50) + 30 + (i < 7 ? 20 : 0),
    })
  }

  // 生成 Top Skills 排行
  const topSkills: SkillUsageRank[] = skills.map((skill, index) => ({
    rank: index + 1,
    skillId: skill.id,
    skillName: skill.name,
    category: skill.category,
    callCount: Math.floor(Math.random() * 500) + 100,
    successRate: Math.random() * 10 + 90,
    avgRating: Math.random() * 1 + 4,
    totalDuration: Math.floor(Math.random() * 10000) + 5000,
  })).sort((a, b) => b.callCount - a.callCount)
    .map((skill, index) => ({ ...skill, rank: index + 1 }))

  return {
    totalCalls: 1234,
    avgSatisfaction: 4.7,
    avgSuccessRate: 98.5,
    avgResponseTime: 1250,
    trendData,
    topSkills,
    categoryDistribution: [
      { category: 'Frontend', count: 350, percentage: 28.4 },
      { category: 'AI/ML', count: 280, percentage: 22.7 },
      { category: 'DevOps', count: 250, percentage: 20.3 },
      { category: 'Backend', count: 200, percentage: 16.2 },
      { category: 'Productivity', count: 154, percentage: 12.5 },
    ],
  }
}

/** 生成单个追踪事件 */
function generateMockEvent(skillIndex: number = 0): TrackingEvent {
  const skills = [
    { id: '1', name: 'frontend-agent' },
    { id: '2', name: 'ai-ml-agent' },
    { id: '3', name: 'devops-agent' },
    { id: '4', name: 'backend-agent' },
    { id: '5', name: 'code-review-assistant' },
  ]
  const skill = skills[skillIndex % skills.length]
  const success = Math.random() > 0.05

  return {
    id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    skillId: skill.id,
    skillName: skill.name,
    agentId: `agent_${Math.floor(Math.random() * 3) + 1}`,
    userId: 'user_demo',
    timestamp: new Date().toISOString(),
    duration: Math.floor(Math.random() * 2000) + 500,
    success,
    errorMessage: success ? undefined : 'Connection timeout',
    context: {
      taskType: ['code-generation', 'code-review', 'refactoring', 'testing'][Math.floor(Math.random() * 4)],
      inputTokens: Math.floor(Math.random() * 1000) + 100,
      outputTokens: Math.floor(Math.random() * 500) + 50,
    },
    feedback: success ? {
      rating: Math.floor(Math.random() * 2) + 4,
      comment: ['效果很好', '满足需求', '基本满意', '还需要调整'][Math.floor(Math.random() * 4)],
    } : undefined,
  }
}

// ============================================
// API 函数
// ============================================

/** 获取追踪统计数据 - 优先使用模拟数据，无需后端 */
export async function fetchTrackingStats(timeRange?: string): Promise<TrackingStats> {
  // 直接返回模拟数据，避免后端 500 错误
  return generateMockStats()
}

/** 获取追踪事件列表 - 优先使用模拟数据，无需后端 */
export async function fetchTrackingEvents(params?: {
  page?: number
  limit?: number
  skillId?: string
}): Promise<{ events: TrackingEvent[]; total: number }> {
  // 直接返回模拟事件，避免后端 500 错误
  const limit = params?.limit || 20
  const events = Array.from({ length: limit }, (_, i) => generateMockEvent(i))
  return { events, total: 150 }
}

/** 获取特定 Skill 的使用数据 - 使用模拟数据 */
export async function fetchSkillUsageStats(skillId: string): Promise<{
  skillId: string
  skillName: string
  totalCalls: number
  successRate: number
  avgDuration: number
  recentEvents: TrackingEvent[]
}> {
  return {
    skillId,
    skillName: 'unknown',
    totalCalls: Math.floor(Math.random() * 500) + 100,
    successRate: Math.random() * 10 + 90,
    avgDuration: Math.floor(Math.random() * 1000) + 800,
    recentEvents: Array.from({ length: 5 }, () => generateMockEvent()),
  }
}

// ============================================
// 本地存储操作
// ============================================

/** 获取本地存储的追踪事件 */
export function getLocalTrackingEvents(): TrackingEvent[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TRACKING_EVENTS)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

/** 保存追踪事件到本地存储 */
export function saveTrackingEvent(event: TrackingEvent): void {
  try {
    const events = getLocalTrackingEvents()
    events.unshift(event)
    // 只保留最近 1000 条
    const trimmed = events.slice(0, 1000)
    localStorage.setItem(STORAGE_KEYS.TRACKING_EVENTS, JSON.stringify(trimmed))
  } catch (error) {
    console.error('Failed to save tracking event:', error)
  }
}

/** 记录 Skill 使用事件 - 仅保存到本地存储 */
export async function trackSkillUsage(
  event: Omit<TrackingEvent, 'id' | 'timestamp'>
): Promise<TrackingEvent> {
  const fullEvent: TrackingEvent = {
    ...event,
    id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
  }

  // 仅保存到本地存储
  saveTrackingEvent(fullEvent)

  return fullEvent
}

/** 清除所有追踪数据 */
export function clearAllTrackingData(): void {
  localStorage.removeItem(STORAGE_KEYS.TRACKING_EVENTS)
  localStorage.removeItem(STORAGE_KEYS.TRACKING_STATS)
}

/** 获取统计数据（合并本地和服务器数据） */
export async function getMergedStats(): Promise<TrackingStats> {
  const [serverStats, localEvents] = await Promise.all([
    fetchTrackingStats(),
    Promise.resolve(getLocalTrackingEvents()),
  ])

  // 如果有本地事件，可以用来增强统计数据
  if (localEvents.length > 0) {
    const localCalls = localEvents.length
    return {
      ...serverStats,
      totalCalls: serverStats.totalCalls + localCalls,
    }
  }

  return serverStats
}

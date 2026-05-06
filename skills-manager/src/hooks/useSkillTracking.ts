import { useCallback } from 'react'
import { useTrackingStore } from '@/stores/trackingStore'
import { trackSkillUsage } from '@/api/tracking'
import type { TrackingEvent } from '@/types'

// ============================================
// 类型定义
// ============================================

interface TrackSkillOptions {
  skillId: string
  skillName: string
  agentId?: string
  context?: Partial<TrackingEvent['context']>
}

/**
 * Skill 追踪 Hook
 * 用于在组件中追踪 Skill 使用情况
 */
export function useSkillTracking() {
  const { trackUsage } = useTrackingStore()

  /**
   * 追踪一次 Skill 调用
   */
  const trackSkill = useCallback(
    async (options: TrackSkillOptions) => {
      const { skillId, skillName, agentId, context } = options

      const event: Omit<TrackingEvent, 'id' | 'timestamp'> = {
        skillId,
        skillName,
        agentId,
        userId: 'current_user', // 在实际应用中从 auth store 获取
        duration: 0, // 会在实际调用中更新
        success: true,
        context: {
          taskType: context?.taskType || 'general',
          inputTokens: context?.inputTokens || 0,
          outputTokens: context?.outputTokens || 0,
        },
      }

      // 追踪使用
      await trackUsage(event)

      // 同时发送到 API
      await trackSkillUsage(event)
    },
    [trackUsage]
  )

  /**
   * 追踪一次成功的 Skill 调用
   */
  const trackSuccess = useCallback(
    async (options: TrackSkillOptions & { duration: number }) => {
      const { skillId, skillName, agentId, duration, context } = options

      const event: Omit<TrackingEvent, 'id' | 'timestamp'> = {
        skillId,
        skillName,
        agentId,
        userId: 'current_user',
        duration,
        success: true,
        context: {
          taskType: context?.taskType || 'general',
          inputTokens: context?.inputTokens || 0,
          outputTokens: context?.outputTokens || 0,
        },
      }

      await trackUsage(event)
      await trackSkillUsage(event)
    },
    [trackUsage]
  )

  /**
   * 追踪一次失败的 Skill 调用
   */
  const trackError = useCallback(
    async (options: TrackSkillOptions & { error: string; duration: number }) => {
      const { skillId, skillName, agentId, error, duration, context } = options

      const event: Omit<TrackingEvent, 'id' | 'timestamp'> = {
        skillId,
        skillName,
        agentId,
        userId: 'current_user',
        duration,
        success: false,
        errorMessage: error,
        context: {
          taskType: context?.taskType || 'general',
          inputTokens: context?.inputTokens || 0,
          outputTokens: context?.outputTokens || 0,
        },
      }

      await trackUsage(event)
      await trackSkillUsage(event)
    },
    [trackUsage]
  )

  /**
   * 追踪用户反馈
   */
  const trackFeedback = useCallback(
    async (
      eventId: string,
      rating: number,
      comment?: string
    ) => {
      // 获取当前事件并更新反馈
      const { events } = useTrackingStore.getState()
      const event = events.find((e) => e.id === eventId)

      if (event) {
        const updatedEvent: TrackingEvent = {
          ...event,
          feedback: {
            rating,
            comment,
          },
        }

        // 更新本地状态
        const newEvents = events.map((e) =>
          e.id === eventId ? updatedEvent : e
        )
        useTrackingStore.setState({ events: newEvents })
      }
    },
    []
  )

  return {
    trackSkill,
    trackSuccess,
    trackError,
    trackFeedback,
  }
}

// ============================================
// 追踪工具函数
// ============================================

/**
 * 便捷函数：快速追踪 Skill 使用
 * 可在非 React 组件中使用
 */
export function quickTrackSkill(options: TrackSkillOptions) {
  const event: Omit<TrackingEvent, 'id' | 'timestamp'> = {
    skillId: options.skillId,
    skillName: options.skillName,
    agentId: options.agentId,
    userId: 'current_user',
    duration: 0,
    success: true,
    context: {
      taskType: options.context?.taskType || 'general',
      inputTokens: options.context?.inputTokens || 0,
      outputTokens: options.context?.outputTokens || 0,
    },
  }

  return trackSkillUsage(event)
}

/**
 * 创建追踪装饰器
 * 用于包装异步函数并自动追踪执行结果
 */
export function withTracking<T extends (...args: any[]) => Promise<any>>(
  skillId: string,
  skillName: string,
  func: T
): T {
  return (async (...args: Parameters<T>) => {
    const startTime = Date.now()

    try {
      const result = await func(...args)
      const duration = Date.now() - startTime

      await quickTrackSkill({
        skillId,
        skillName,
        context: {
          taskType: 'function-call',
        },
      })

      return result
    } catch (error) {
      const duration = Date.now() - startTime

      await trackSkillUsage({
        skillId,
        skillName,
        userId: 'current_user',
        duration,
        success: false,
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        context: {
          taskType: 'function-call',
        },
      })

      throw error
    }
  }) as T
}

export default useSkillTracking

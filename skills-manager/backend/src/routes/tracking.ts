import { FastifyInstance } from 'fastify'
import { prisma } from '../utils/prisma.js'
import { z } from 'zod'

const trackEventSchema = z.object({
  skillId: z.string(),
  skillName: z.string(),
  agentId: z.string().optional(),
  duration: z.number(),
  success: z.boolean().default(true),
  errorMessage: z.string().optional(),
  context: z.object({
    taskType: z.string(),
    inputTokens: z.number().optional().default(0),
    outputTokens: z.number().optional().default(0),
  }),
})

export async function trackingRoutes(app: FastifyInstance) {
  // POST /api/v1/tracking/track - Record tracking event
  app.post('/track', async (request, reply) => {
    let userId: string | undefined = undefined

    try {
      const payload = await request.jwtVerify<{ id: string }>()
      userId = payload.id
    } catch {
      // Anonymous tracking allowed
    }

    const body = trackEventSchema.parse(request.body)

    const event = await prisma.trackingEvent.create({
      data: {
        skillId: body.skillId,
        userId,
        agentId: body.agentId,
        duration: body.duration,
        success: body.success,
        errorMessage: body.errorMessage,
        taskType: body.context.taskType,
        inputTokens: body.context.inputTokens,
        outputTokens: body.context.outputTokens,
      },
    })

    return event
  })

  // GET /api/v1/tracking/stats - Get tracking stats
  app.get('/stats', async (request) => {
    const { timeRange } = request.query as { timeRange?: string }

    let dateFilter = {}
    if (timeRange) {
      const days = parseInt(timeRange)
      if (!isNaN(days)) {
        dateFilter = {
          createdAt: {
            gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000),
          },
        }
      }
    }

    const [totalEvents, successRate, avgDuration, topSkillsData] = await Promise.all([
      prisma.trackingEvent.count({ where: dateFilter }),
      prisma.trackingEvent.aggregate({
        where: { ...dateFilter, success: true },
        _count: true,
      }),
      prisma.trackingEvent.aggregate({
        where: dateFilter,
        _avg: { duration: true },
      }),
      prisma.$queryRaw`
        SELECT "skillId", COUNT(*) as "callCount", 
               AVG("success")::float * 100 as "successRate",
               AVG("duration")::float as "avgDuration"
        FROM "TrackingEvent"
        WHERE "createdAt" >= ${dateFilter.createdAt?.gte || new Date(0)}
        GROUP BY "skillId"
        ORDER BY "callCount" DESC
        LIMIT 10
      `,
    ])

    const successRatePercent =
      totalEvents > 0 ? (successRate._count / totalEvents) * 100 : 0

    // 生成趋势数据（最近30天）
    const trendData = []
    for (let i = 29; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayStart = new Date(dateStr)
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000)
      
      const dayCount = await prisma.trackingEvent.count({
        where: {
          createdAt: {
            gte: dayStart,
            lt: dayEnd,
          },
        },
      })
      
      trendData.push({
        date: dateStr,
        value: dayCount,
      })
    }

    // 格式化 top skills
    const topSkills = (topSkillsData as any[]).map((item, index) => ({
      rank: index + 1,
      skillId: item.skillId,
      skillName: item.skillId, // 使用 skillId 作为名称
      category: 'general',
      callCount: Number(item.callCount),
      successRate: Number(item.successRate?.toFixed(1)) || 0,
      avgRating: 4.5, // 默认值
      totalDuration: Math.round(Number(item.avgDuration) * Number(item.callCount)),
    }))

    return {
      totalCalls: totalEvents,
      avgSatisfaction: 4.5, // 默认值
      avgSuccessRate: Number(successRatePercent.toFixed(1)),
      avgResponseTime: Math.round(avgDuration._avg.duration || 0),
      trendData,
      topSkills,
      categoryDistribution: [
        { category: 'General', count: totalEvents, percentage: 100 },
      ],
    }
  })

  // GET /api/v1/tracking/events - List tracking events
  app.get('/events', async (request) => {
    const { skillId, page = 1, limit = 20 } = request.query as {
      skillId?: string
      page?: number
      limit?: number
    }

    const where: any = {}
    if (skillId) where.skillId = skillId

    const [events, total] = await Promise.all([
      prisma.trackingEvent.findMany({
        where,
        include: {
          skill: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: ((page as number) - 1) * (limit as number),
        take: limit as number,
      }),
      prisma.trackingEvent.count({ where }),
    ])

    return { events, total }
  })
}

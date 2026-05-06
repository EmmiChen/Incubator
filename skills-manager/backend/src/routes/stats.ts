import { FastifyInstance } from 'fastify'
import { prisma } from '../utils/prisma.js'

export async function statsRoutes(app: FastifyInstance) {
  // GET /api/v1/stats - Get overall stats
  app.get('/', async () => {
    const [skillsCount, categoriesCount, usersCount, recentCount] = await Promise.all([
      prisma.skill.count(),
      prisma.category.count(),
      prisma.user.count(),
      prisma.skill.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
    ])

    // Get popular tags
    const tags = await prisma.tag.findMany({
      include: {
        _count: { select: { skills: true } },
      },
      orderBy: { skills: { _count: 'desc' } },
      take: 5,
    })

    // Get category stats
    const categoryStats = await prisma.category.findMany({
      include: {
        _count: { select: { skills: true } },
      },
    })

    return {
      total: skillsCount,
      categories: categoriesCount,
      developers: usersCount,
      recent: recentCount,
      popularTags: tags.map((t) => ({ name: t.name, count: t._count.skills })),
      categoryStats: categoryStats.map((c) => ({
        category: c.name,
        count: c._count.skills,
      })),
    }
  })
}

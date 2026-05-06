import { FastifyInstance } from 'fastify'
import { prisma } from '../utils/prisma.js'

export async function categoriesRoutes(app: FastifyInstance) {
  // GET /api/v1/categories - List all categories
  app.get('/', async () => {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { skills: true },
        },
      },
      orderBy: { name: 'asc' },
    })

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      description: cat.description,
      color: cat.color,
      count: cat._count.skills,
    }))
  })
}

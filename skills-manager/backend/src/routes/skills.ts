import { FastifyInstance } from 'fastify'
import { prisma } from '../utils/prisma.js'
import { z } from 'zod'

const querySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(['installs', 'rating', 'name', 'createdAt']).optional().default('installs'),
  order: z.enum(['asc', 'desc']).optional().default('desc'),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(12),
})

export async function skillsRoutes(app: FastifyInstance) {
  // GET /api/v1/skills - List all skills
  app.get('/', async (request) => {
    const query = querySchema.parse(request.query)
    const { category, search, sort, order, page, limit } = query
    const skip = (page - 1) * limit

    const where: any = {}
    if (category) where.categoryId = category
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [skills, total] = await Promise.all([
      prisma.skill.findMany({
        where,
        include: {
          category: true,
          tags: true,
        },
        orderBy: { [sort]: order },
        skip,
        take: limit,
      }),
      prisma.skill.count({ where }),
    ])

    return {
      skills,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }
  })

  // GET /api/v1/skills/:id - Get skill by id
  app.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const skill = await prisma.skill.findUnique({
      where: { id },
      include: {
        category: true,
        tags: true,
      },
    })

    if (!skill) {
      return reply.status(404).send({ error: 'Skill not found' })
    }

    return skill
  })
}

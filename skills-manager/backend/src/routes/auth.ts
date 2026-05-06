import { FastifyInstance } from 'fastify'
import { prisma } from '../utils/prisma.js'
import bcrypt from 'bcrypt'
import { z } from 'zod'

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
})

export async function authRoutes(app: FastifyInstance) {
  // POST /api/v1/auth/register
  app.post('/register', async (request, reply) => {
    const body = registerSchema.parse(request.body)

    const existing = await prisma.user.findUnique({
      where: { email: body.email },
    })

    if (existing) {
      return reply.status(400).send({ error: 'Email already registered' })
    }

    const hashedPassword = await bcrypt.hash(body.password, 10)

    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    })

    const token = app.jwt.sign({ id: user.id, email: user.email })

    return { user, token }
  })

  // POST /api/v1/auth/login
  app.post('/login', async (request, reply) => {
    const body = loginSchema.parse(request.body)

    const user = await prisma.user.findUnique({
      where: { email: body.email },
    })

    if (!user) {
      return reply.status(401).send({ error: 'Invalid credentials' })
    }

    const valid = await bcrypt.compare(body.password, user.password)

    if (!valid) {
      return reply.status(401).send({ error: 'Invalid credentials' })
    }

    const token = app.jwt.sign({ id: user.id, email: user.email })

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        favorites: [],
        createdAt: user.createdAt,
      },
      token,
    }
  })

  // GET /api/v1/auth/me - Get current user
  app.get('/me', async (request, reply) => {
    try {
      const { id } = await request.jwtVerify<{ id: string }>()

      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          avatar: true,
          role: true,
          favorites: {
            select: { skillId: true },
          },
          createdAt: true,
        },
      })

      if (!user) {
        return reply.status(404).send({ error: 'User not found' })
      }

      return {
        ...user,
        favorites: user.favorites.map((f) => f.skillId),
      }
    } catch {
      return reply.status(401).send({ error: 'Unauthorized' })
    }
  })
}

import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { skillsRoutes } from './routes/skills.js'
import { categoriesRoutes } from './routes/categories.js'
import { authRoutes } from './routes/auth.js'
import { trackingRoutes } from './routes/tracking.js'
import { statsRoutes } from './routes/stats.js'

const app = Fastify({
  logger: true,
})

// Plugins
await app.register(cors, { origin: true })
await app.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' })
await app.register(swagger, {
  openapi: {
    info: { title: 'Skills Manager API', version: '1.0.0' },
  },
})
await app.register(swaggerUi, { routePrefix: '/docs' })

// Health check
app.get('/health', async () => ({ status: 'ok' }))

// Routes
await app.register(skillsRoutes, { prefix: '/api/v1/skills' })
await app.register(categoriesRoutes, { prefix: '/api/v1/categories' })
await app.register(authRoutes, { prefix: '/api/v1/auth' })
await app.register(trackingRoutes, { prefix: '/api/v1/tracking' })
await app.register(statsRoutes, { prefix: '/api/v1/stats' })

// Start server
const start = async () => {
  const port = Number(process.env.PORT) || 8080
  try {
    await app.listen({ port, host: '0.0.0.0' })
    console.log(`Server running at http://localhost:${port}`)
    console.log(`API docs at http://localhost:${port}/docs`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()

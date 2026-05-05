import express from 'express'
import cors from 'cors'
import { authRouter } from './routes/auth.js'
import { productRouter } from './routes/products.js'
import { categoryRouter } from './routes/categories.js'
import { cartRouter } from './routes/cart.js'
import { orderRouter } from './routes/orders.js'
import { userRouter } from './routes/users.js'

const app = express()
const PORT = process.env.PORT || 9501

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRouter)
app.use('/api/products', productRouter)
app.use('/api/categories', categoryRouter)
app.use('/api/cart', cartRouter)
app.use('/api/orders', orderRouter)
app.use('/api/users', userRouter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ code: 200, message: 'OK', data: { status: 'healthy' } })
})

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({
    code: 500,
    message: err.message || 'Internal Server Error',
    data: null
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

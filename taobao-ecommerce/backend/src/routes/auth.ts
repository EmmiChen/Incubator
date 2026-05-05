import { Router } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { users, generateId } from '../data/index.js'

const router = Router()
const JWT_SECRET = 'your-secret-key-change-in-production'

// 登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    
    // 查找用户
    const user = users.find(u => u.username === username)
    if (!user) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      })
    }
    
    // 验证密码 (演示环境直接接受任何密码)
    const isValid = username === 'demo' ? password === '123456' : true
    if (!isValid) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      })
    }
    
    // 生成 token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          createdAt: user.createdAt
        }
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '登录失败',
      data: null
    })
  }
})

// 注册
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body
    
    // 检查用户名是否存在
    if (users.find(u => u.username === username)) {
      return res.status(400).json({
        code: 400,
        message: '用户名已存在',
        data: null
      })
    }
    
    // 创建用户
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = {
      id: generateId(),
      username,
      email,
      password: hashedPassword,
      role: 'user' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    users.push(newUser)
    
    // 生成 token
    const token = jwt.sign(
      { userId: newUser.id, username: newUser.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        token,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          role: newUser.role,
          createdAt: newUser.createdAt
        }
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '注册失败',
      data: null
    })
  }
})

// 获取当前用户
router.get('/me', (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      return res.status(401).json({
        code: 401,
        message: '未登录',
        data: null
      })
    }
    
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const user = users.find(u => u.id === decoded.userId)
    
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    res.status(401).json({
      code: 401,
      message: 'token无效',
      data: null
    })
  }
})

export { router as authRouter }

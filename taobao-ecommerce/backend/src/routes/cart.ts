import { Router } from 'express'
import { cartItems, products, generateId } from '../data/index.js'

const router = Router()

// 获取购物车
router.get('/', (req, res) => {
  try {
    // 演示环境使用固定用户ID
    const userId = '1'
    
    const items = cartItems
      .filter(item => item.userId === userId)
      .map(item => {
        const product = products.find(p => p.id === item.productId)
        return {
          ...item,
          product
        }
      })
    
    res.json({
      code: 200,
      message: 'success',
      data: items
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取购物车失败',
      data: null
    })
  }
})

// 添加商品到购物车
router.post('/', (req, res) => {
  try {
    const userId = '1'
    const { productId, quantity = 1 } = req.body
    
    // 检查商品是否存在
    const product = products.find(p => p.id === productId)
    if (!product) {
      return res.status(404).json({
        code: 404,
        message: '商品不存在',
        data: null
      })
    }
    
    // 检查是否已在购物车
    const existing = cartItems.find(
      item => item.userId === userId && item.productId === productId
    )
    
    if (existing) {
      existing.quantity += quantity
      return res.json({
        code: 200,
        message: 'success',
        data: {
          ...existing,
          product
        }
      })
    }
    
    const newItem = {
      id: generateId(),
      userId,
      productId,
      quantity,
      createdAt: new Date().toISOString()
    }
    
    cartItems.push(newItem)
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        ...newItem,
        product
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '添加购物车失败',
      data: null
    })
  }
})

// 更新购物车商品数量
router.put('/:id', (req, res) => {
  try {
    const { quantity } = req.body
    const item = cartItems.find(i => i.id === req.params.id)
    
    if (!item) {
      return res.status(404).json({
        code: 404,
        message: '购物车项不存在',
        data: null
      })
    }
    
    item.quantity = quantity
    
    res.json({
      code: 200,
      message: 'success',
      data: item
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '更新失败',
      data: null
    })
  }
})

// 删除购物车商品
router.delete('/:id', (req, res) => {
  try {
    const index = cartItems.findIndex(i => i.id === req.params.id)
    
    if (index === -1) {
      return res.status(404).json({
        code: 404,
        message: '购物车项不存在',
        data: null
      })
    }
    
    cartItems.splice(index, 1)
    
    res.json({
      code: 200,
      message: 'success',
      data: null
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '删除失败',
      data: null
    })
  }
})

// 清空购物车
router.delete('/', (req, res) => {
  try {
    const userId = '1'
    const userItems = cartItems.filter(i => i.userId === userId)
    userItems.forEach(item => {
      const index = cartItems.indexOf(item)
      cartItems.splice(index, 1)
    })
    
    res.json({
      code: 200,
      message: 'success',
      data: null
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '清空失败',
      data: null
    })
  }
})

export { router as cartRouter }

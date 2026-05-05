import { Router } from 'express'
import { orders, orderItems, cartItems, products, addresses, generateId } from '../data/index.js'

const router = Router()

// 获取订单列表
router.get('/', (req, res) => {
  try {
    const userId = '1'
    const { status, page = 1, pageSize = 10 } = req.query
    
    let filtered = orders.filter(o => o.userId === userId)
    
    if (status) {
      filtered = filtered.filter(o => o.status === status)
    }
    
    // 添加订单项
    const result = filtered.map(order => {
      const items = orderItems.filter(i => i.orderId === order.id)
      const itemsWithProducts = items.map(item => ({
        ...item,
        product: products.find(p => p.id === item.productId)
      }))
      const address = addresses.find(a => a.id === order.addressId)
      return {
        ...order,
        items: itemsWithProducts,
        address
      }
    })
    
    const total = result.length
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        items: result,
        total,
        page: Number(page),
        pageSize: Number(pageSize),
        totalPages: Math.ceil(total / Number(pageSize))
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取订单列表失败',
      data: null
    })
  }
})

// 获取订单详情
router.get('/:id', (req, res) => {
  try {
    const order = orders.find(o => o.id === req.params.id)
    
    if (!order) {
      return res.status(404).json({
        code: 404,
        message: '订单不存在',
        data: null
      })
    }
    
    const items = orderItems.filter(i => i.orderId === order.id)
    const itemsWithProducts = items.map(item => ({
      ...item,
      product: products.find(p => p.id === item.productId)
    }))
    const address = addresses.find(a => a.id === order.addressId)
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        ...order,
        items: itemsWithProducts,
        address
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取订单详情失败',
      data: null
    })
  }
})

// 创建订单
router.post('/', (req, res) => {
  try {
    const userId = '1'
    const { addressId, remark } = req.body
    
    // 获取购物车选中的商品
    const cartData = cartItems.filter(i => i.userId === userId)
    
    if (cartData.length === 0) {
      return res.status(400).json({
        code: 400,
        message: '购物车为空',
        data: null
      })
    }
    
    // 计算总价
    let totalAmount = 0
    cartData.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      if (product) {
        totalAmount += product.price * item.quantity
      }
    })
    
    // 创建订单
    const order = {
      id: generateId(),
      orderNo: `TB${Date.now()}`,
      userId,
      totalAmount,
      status: 'pending' as const,
      addressId,
      remark,
      createdAt: new Date().toISOString()
    }
    
    orders.push(order)
    
    // 创建订单项
    cartData.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      if (product) {
        orderItems.push({
          id: generateId(),
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: product.price
        })
      }
    })
    
    // 清空购物车
    cartItems.splice(0, cartItems.length)
    
    res.json({
      code: 200,
      message: 'success',
      data: order
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '创建订单失败',
      data: null
    })
  }
})

// 取消订单
router.put('/:id/cancel', (req, res) => {
  try {
    const order = orders.find(o => o.id === req.params.id)
    
    if (!order) {
      return res.status(404).json({
        code: 404,
        message: '订单不存在',
        data: null
      })
    }
    
    if (order.status !== 'pending') {
      return res.status(400).json({
        code: 400,
        message: '该订单无法取消',
        data: null
      })
    }
    
    order.status = 'cancelled'
    
    res.json({
      code: 200,
      message: 'success',
      data: order
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '取消订单失败',
      data: null
    })
  }
})

export { router as orderRouter }

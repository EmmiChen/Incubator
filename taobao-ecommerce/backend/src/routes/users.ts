import { Router } from 'express'
import { users, addresses, favorites, products, generateId } from '../data/index.js'

const router = Router()

// 获取用户资料
router.get('/profile', (req, res) => {
  try {
    const userId = '1'
    const user = users.find(u => u.id === userId)
    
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
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取用户资料失败',
      data: null
    })
  }
})

// 更新用户资料
router.put('/profile', (req, res) => {
  try {
    const userId = '1'
    const user = users.find(u => u.id === userId)
    
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }
    
    const { username, email, phone, avatar } = req.body
    
    if (username) user.username = username
    if (email) user.email = email
    if (phone) user.phone = phone
    if (avatar) user.avatar = avatar
    user.updatedAt = new Date().toISOString()
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '更新失败',
      data: null
    })
  }
})

// 获取收货地址
router.get('/addresses', (req, res) => {
  try {
    const userId = '1'
    const userAddresses = addresses.filter(a => a.userId === userId)
    
    res.json({
      code: 200,
      message: 'success',
      data: userAddresses
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取地址失败',
      data: null
    })
  }
})

// 添加收货地址
router.post('/addresses', (req, res) => {
  try {
    const userId = '1'
    const { receiver, phone, province, city, district, detail, isDefault = false } = req.body
    
    // 如果设为默认，先取消其他默认
    if (isDefault) {
      addresses.forEach(a => {
        if (a.userId === userId) a.isDefault = false
      })
    }
    
    const newAddress = {
      id: generateId(),
      userId,
      receiver,
      phone,
      province,
      city,
      district,
      detail,
      isDefault,
      createdAt: new Date().toISOString()
    }
    
    addresses.push(newAddress)
    
    res.json({
      code: 200,
      message: 'success',
      data: newAddress
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '添加失败',
      data: null
    })
  }
})

// 更新收货地址
router.put('/addresses/:id', (req, res) => {
  try {
    const address = addresses.find(a => a.id === req.params.id)
    
    if (!address) {
      return res.status(404).json({
        code: 404,
        message: '地址不存在',
        data: null
      })
    }
    
    const { receiver, phone, province, city, district, detail, isDefault } = req.body
    
    if (receiver) address.receiver = receiver
    if (phone) address.phone = phone
    if (province) address.province = province
    if (city) address.city = city
    if (district) address.district = district
    if (detail) address.detail = detail
    if (isDefault !== undefined) {
      if (isDefault) {
        addresses.forEach(a => {
          if (a.userId === address.userId) a.isDefault = false
        })
      }
      address.isDefault = isDefault
    }
    
    res.json({
      code: 200,
      message: 'success',
      data: address
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '更新失败',
      data: null
    })
  }
})

// 删除收货地址
router.delete('/addresses/:id', (req, res) => {
  try {
    const index = addresses.findIndex(a => a.id === req.params.id)
    
    if (index === -1) {
      return res.status(404).json({
        code: 404,
        message: '地址不存在',
        data: null
      })
    }
    
    addresses.splice(index, 1)
    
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

// 获取收藏列表
router.get('/favorites', (req, res) => {
  try {
    const userId = '1'
    const userFavorites = favorites
      .filter(f => f.userId === userId)
      .map(f => ({
        ...f,
        product: products.find(p => p.id === f.productId)
      }))
    
    res.json({
      code: 200,
      message: 'success',
      data: userFavorites
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取收藏失败',
      data: null
    })
  }
})

// 添加收藏
router.post('/favorites', (req, res) => {
  try {
    const userId = '1'
    const { productId } = req.body
    
    // 检查是否已收藏
    const existing = favorites.find(
      f => f.userId === userId && f.productId === productId
    )
    
    if (existing) {
      return res.json({
        code: 200,
        message: 'success',
        data: existing
      })
    }
    
    const newFavorite = {
      id: generateId(),
      userId,
      productId,
      createdAt: new Date().toISOString()
    }
    
    favorites.push(newFavorite)
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        ...newFavorite,
        product: products.find(p => p.id === productId)
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '添加收藏失败',
      data: null
    })
  }
})

// 删除收藏
router.delete('/favorites/:id', (req, res) => {
  try {
    const index = favorites.findIndex(f => f.id === req.params.id)
    
    if (index === -1) {
      return res.status(404).json({
        code: 404,
        message: '收藏不存在',
        data: null
      })
    }
    
    favorites.splice(index, 1)
    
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

export { router as userRouter }

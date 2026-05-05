import { Router } from 'express'
import { products, categories } from '../data/index.js'

const router = Router()

// 获取商品列表
router.get('/', (req, res) => {
  try {
    const { categoryId, sort, page = 1, pageSize = 12 } = req.query
    
    let filtered = products.filter(p => p.isActive)
    
    if (categoryId) {
      filtered = filtered.filter(p => p.categoryId === categoryId)
    }
    
    // 排序
    switch (sort) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'sales':
        filtered.sort((a, b) => b.sales - a.sales)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
    }
    
    const total = filtered.length
    const start = (Number(page) - 1) * Number(pageSize)
    const items = filtered.slice(start, start + Number(pageSize))
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        items,
        total,
        page: Number(page),
        pageSize: Number(pageSize),
        totalPages: Math.ceil(total / Number(pageSize))
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取商品列表失败',
      data: null
    })
  }
})

// 获取商品详情
router.get('/:id', (req, res) => {
  try {
    const product = products.find(p => p.id === req.params.id)
    
    if (!product) {
      return res.status(404).json({
        code: 404,
        message: '商品不存在',
        data: null
      })
    }
    
    // 添加分类信息
    const category = categories.find(c => c.id === product.categoryId)
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        ...product,
        category
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取商品详情失败',
      data: null
    })
  }
})

// 搜索商品
router.get('/search', (req, res) => {
  try {
    const { keyword, page = 1, pageSize = 12 } = req.query
    
    let filtered = products.filter(p => p.isActive)
    
    if (keyword) {
      const k = keyword.toString().toLowerCase()
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(k) ||
        p.description?.toLowerCase().includes(k)
      )
    }
    
    const total = filtered.length
    const start = (Number(page) - 1) * Number(pageSize)
    const items = filtered.slice(start, start + Number(pageSize))
    
    res.json({
      code: 200,
      message: 'success',
      data: {
        items,
        total,
        page: Number(page),
        pageSize: Number(pageSize),
        totalPages: Math.ceil(total / Number(pageSize))
      }
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '搜索失败',
      data: null
    })
  }
})

// 推荐商品
router.get('/recommend', (req, res) => {
  try {
    const recommended = products
      .filter(p => p.isActive)
      .sort(() => Math.random() - 0.5)
      .slice(0, 8)
    
    res.json({
      code: 200,
      message: 'success',
      data: recommended
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取推荐失败',
      data: null
    })
  }
})

// 热门商品
router.get('/hot', (req, res) => {
  try {
    const hot = products
      .filter(p => p.isActive)
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 8)
    
    res.json({
      code: 200,
      message: 'success',
      data: hot
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取热门失败',
      data: null
    })
  }
})

export { router as productRouter }

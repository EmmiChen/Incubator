import { Router } from 'express'
import { categories, products } from '../data/index.js'

const router = Router()

// 获取所有分类
router.get('/', (req, res) => {
  try {
    const result = categories
      .filter(c => c.isActive)
      .map(c => ({
        ...c,
        productCount: products.filter(p => p.categoryId === c.id && p.isActive).length
      }))
    
    res.json({
      code: 200,
      message: 'success',
      data: result
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取分类失败',
      data: null
    })
  }
})

// 获取分类详情
router.get('/:id', (req, res) => {
  try {
    const category = categories.find(c => c.id === req.params.id)
    
    if (!category) {
      return res.status(404).json({
        code: 404,
        message: '分类不存在',
        data: null
      })
    }
    
    res.json({
      code: 200,
      message: 'success',
      data: category
    })
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '获取分类详情失败',
      data: null
    })
  }
})

// 获取分类下的商品
router.get('/:id/products', (req, res) => {
  try {
    const { page = 1, pageSize = 12 } = req.query
    
    const filtered = products.filter(
      p => p.categoryId === req.params.id && p.isActive
    )
    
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
      message: '获取分类商品失败',
      data: null
    })
  }
})

export { router as categoryRouter }

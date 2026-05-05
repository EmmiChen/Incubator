import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Row, Col, Button, Empty, message, Checkbox } from 'antd'
import { HeartOutlined, ShoppingCartOutlined, DeleteOutlined } from '@ant-design/icons'
import type { Product } from '@/types'
import './Favorites.css'

// 模拟收藏数据
const mockFavorites: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB 钛金属设计 全网通5G手机',
    price: 9999,
    originalPrice: 10999,
    stock: 100,
    sales: 2345,
    rating: 4.9,
    reviewCount: 5823,
    images: ['https://picsum.photos/400/400?random=1'],
    categoryId: '1',
    shopId: '1',
    isActive: true,
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'MacBook Pro 14英寸 M3 Pro芯片 16+512GB',
    price: 16999,
    originalPrice: 18999,
    stock: 50,
    sales: 1234,
    rating: 4.8,
    reviewCount: 3456,
    images: ['https://picsum.photos/400/400?random=2'],
    categoryId: '2',
    shopId: '2',
    isActive: true,
    createdAt: '2024-01-02',
  },
  {
    id: '3',
    name: 'Nike Air Jordan 1 复古篮球鞋 黑白配色',
    price: 1499,
    originalPrice: 1699,
    stock: 200,
    sales: 5678,
    rating: 4.7,
    reviewCount: 8901,
    images: ['https://picsum.photos/400/400?random=3'],
    categoryId: '3',
    shopId: '3',
    isActive: true,
    createdAt: '2024-01-03',
  },
  {
    id: '4',
    name: 'SK-II 护肤精华露 神仙水 230ml',
    price: 899,
    originalPrice: 999,
    stock: 150,
    sales: 3456,
    rating: 4.9,
    reviewCount: 12345,
    images: ['https://picsum.photos/400/400?random=4'],
    categoryId: '4',
    shopId: '4',
    isActive: true,
    createdAt: '2024-01-04',
  },
]

const Favorites = () => {
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>(mockFavorites)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const handleRemove = (id: string) => {
    setProducts(products.filter(p => p.id !== id))
    setSelectedIds(selectedIds.filter(i => i !== id))
    message.success('已取消收藏')
  }

  const handleAddToCart = (id: string) => {
    message.success('已加入购物车')
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(products.map(p => p.id))
    } else {
      setSelectedIds([])
    }
  }

  const handleBatchRemove = () => {
    setProducts(products.filter(p => !selectedIds.includes(p.id)))
    setSelectedIds([])
    message.success('已取消收藏')
  }

  if (products.length === 0) {
    return (
      <Card className="favorites-page">
        <Empty
          image={<HeartOutlined style={{ fontSize: 80, color: '#ccc' }} />}
          description="暂无收藏商品"
        >
          <Button type="primary" onClick={() => navigate('/')}>
            去逛逛
          </Button>
        </Empty>
      </Card>
    )
  }

  return (
    <div className="favorites-page animate-fade-in">
      <Card 
        title={`我的收藏 (${products.length})`}
        extra={
          <div className="favorites-actions">
            <Checkbox
              checked={selectedIds.length === products.length}
              indeterminate={selectedIds.length > 0 && selectedIds.length < products.length}
              onChange={(e) => handleSelectAll(e.target.checked)}
            >
              全选
            </Checkbox>
            <Button 
              danger
              disabled={selectedIds.length === 0}
              onClick={handleBatchRemove}
            >
              批量删除
            </Button>
          </div>
        }
      >
        <Row gutter={[16, 16]}>
          {products.map((product) => (
            <Col xs={12} sm={12} md={8} lg={6} key={product.id}>
              <Card
                hoverable
                className="favorite-card"
                cover={
                  <div className="card-image-wrapper">
                    <Checkbox
                      checked={selectedIds.includes(product.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedIds([...selectedIds, product.id])
                        } else {
                          setSelectedIds(selectedIds.filter(i => i !== product.id))
                        }
                      }}
                      className="card-checkbox"
                    />
                    <img 
                      alt={product.name}
                      src={product.images[0]}
                      onClick={() => navigate(`/products/${product.id}`)}
                    />
                  </div>
                }
                actions={[
                  <Button 
                    key="cart" 
                    icon={<ShoppingCartOutlined />}
                    onClick={() => handleAddToCart(product.id)}
                  >
                    加入购物车
                  </Button>,
                  <Button 
                    key="delete" 
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemove(product.id)}
                  />
                ]}
              >
                <Card.Meta
                  title={product.name}
                  description={
                    <div className="card-price">
                      <span className="price">¥{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="original">¥{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  )
}

export default Favorites

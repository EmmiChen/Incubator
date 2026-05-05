import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Carousel, 
  Card, 
  Row, 
  Col, 
  Grid, 
  Typography,
  Badge,
  Button
} from 'antd'
import { 
  ShoppingCartOutlined, 
  HeartOutlined, 
  StarFilled,
  FireOutlined,
  ThunderboltOutlined
} from '@ant-design/icons'
import type { Product, Category } from '@/types'
import './Home.css'

const { Title, Text } = Typography
const { useBreakpoint } = Grid

// 模拟数据
const mockCategories: Category[] = [
  { id: '1', name: '手机数码', icon: '📱', productCount: 1234 },
  { id: '2', name: '电脑办公', icon: '💻', productCount: 856 },
  { id: '3', name: '服饰鞋包', icon: '👗', productCount: 2345 },
  { id: '4', name: '美妆护肤', icon: '💄', productCount: 987 },
  { id: '5', name: '家用电器', icon: '🏠', productCount: 654 },
  { id: '6', name: '食品生鲜', icon: '🍎', productCount: 1567 },
  { id: '7', name: '母婴玩具', icon: '🧸', productCount: 432 },
  { id: '8', name: '运动户外', icon: '⚽', productCount: 765 },
]

const mockProducts: Product[] = [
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
  {
    id: '5',
    name: '戴森 Dyson V15 吸尘器 智能无绳手持',
    price: 4999,
    originalPrice: 5499,
    stock: 80,
    sales: 987,
    rating: 4.8,
    reviewCount: 2345,
    images: ['https://picsum.photos/400/400?random=5'],
    categoryId: '5',
    shopId: '5',
    isActive: true,
    createdAt: '2024-01-05',
  },
  {
    id: '6',
    name: '智利进口车厘子JJ级 2斤礼盒装',
    price: 99,
    originalPrice: 129,
    stock: 500,
    sales: 12345,
    rating: 4.6,
    reviewCount: 45678,
    images: ['https://picsum.photos/400/400?random=6'],
    categoryId: '6',
    shopId: '6',
    isActive: true,
    createdAt: '2024-01-06',
  },
  {
    id: '7',
    name: '乐高 LEGO 星球大战千年隼号积木',
    price: 1699,
    originalPrice: 1899,
    stock: 120,
    sales: 2345,
    rating: 4.9,
    reviewCount: 5678,
    images: ['https://picsum.photos/400/400?random=7'],
    categoryId: '7',
    shopId: '7',
    isActive: true,
    createdAt: '2024-01-07',
  },
  {
    id: '8',
    name: 'Adidas Ultraboost 22 跑步鞋 透气缓震',
    price: 799,
    originalPrice: 999,
    stock: 300,
    sales: 4567,
    rating: 4.7,
    reviewCount: 7890,
    images: ['https://picsum.photos/400/400?random=8'],
    categoryId: '8',
    shopId: '8',
    isActive: true,
    createdAt: '2024-01-08',
  },
]

const mockBanners = [
  { id: 1, image: 'https://picsum.photos/1200/400?random=10', title: '618年中大促' },
  { id: 2, image: 'https://picsum.photos/1200/400?random=11', title: '新品首发' },
  { id: 3, image: 'https://picsum.photos/1200/400?random=12', title: '限时秒杀' },
]

const Home = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [categories] = useState<Category[]>(mockCategories)
  const [loading, setLoading] = useState(false)
  const screens = useBreakpoint()
  const navigate = useNavigate()

  return (
    <div className="home-page animate-fade-in">
      {/* 轮播 Banner */}
      <section className="banner-section">
        <Carousel autoplay dots={{ className: 'custom-dots' }}>
          {mockBanners.map((banner) => (
            <div key={banner.id}>
              <img 
                src={banner.image} 
                alt={banner.title}
                className="banner-image"
              />
            </div>
          ))}
        </Carousel>
      </section>

      {/* 分类导航 */}
      <section className="categories-section">
        <Row gutter={[16, 16]}>
          {categories.map((category) => (
            <Col xs={6} sm={6} md={4} lg={3} key={category.id}>
              <Link 
                to={`/products?categoryId=${category.id}`}
                className="category-card"
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </Link>
            </Col>
          ))}
        </Row>
      </section>

      {/* 热门商品 */}
      <section className="hot-products-section">
        <div className="section-header">
          <Title level={4} className="section-title">
            <FireOutlined style={{ color: '#ff6b6b' }} />
            热门商品
          </Title>
          <Link to="/products?sort=sales" className="more-link">
            查看更多 <span>›</span>
          </Link>
        </div>
        <Row gutter={[16, 16]}>
          {products.slice(0, 8).map((product) => (
            <Col xs={12} sm={12} md={6} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </section>

      {/* 新品推荐 */}
      <section className="new-products-section">
        <div className="section-header">
          <Title level={4} className="section-title">
            <ThunderboltOutlined style={{ color: '#52c41a' }} />
            新品推荐
          </Title>
          <Link to="/products?sort=new" className="more-link">
            查看更多 <span>›</span>
          </Link>
        </div>
        <Row gutter={[16, 16]}>
          {products.slice(0, 4).map((product) => (
            <Col xs={12} sm={12} md={6} key={product.id}>
              <ProductCard product={product} large />
            </Col>
          ))}
        </Row>
      </section>

      {/* 猜你喜欢 */}
      <section className="recommend-section">
        <div className="section-header">
          <Title level={4} className="section-title">
            <StarFilled style={{ color: '#faad14' }} />
            猜你喜欢
          </Title>
        </div>
        <Row gutter={[16, 16]}>
          {products.map((product) => (
            <Col xs={12} sm={12} md={6} lg={4} xl={4} key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </section>
    </div>
  )
}

interface ProductCardProps {
  product: Product
  large?: boolean
}

const ProductCard = ({ product, large }: ProductCardProps) => {
  const navigate = useNavigate()
  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0

  return (
    <Card
      hoverable
      className={`product-card ${large ? 'large' : ''}`}
      cover={
        <div className="product-image-wrapper">
          <img 
            alt={product.name}
            src={product.images[0]}
            className="product-image"
          />
          {discount > 0 && (
            <Badge 
              count={`${discount}折`} 
              style={{ 
                backgroundColor: '#ff6b6b',
                position: 'absolute',
                top: 8,
                right: 8,
              }}
            />
          )}
        </div>
      }
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="current-price">¥{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="original-price">¥{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        <div className="product-meta">
          <span className="sales">
            <FireOutlined /> {product.sales.toLocaleString()}
          </span>
          <span className="rating">
            <StarFilled style={{ color: '#faad14' }} /> {product.rating}
          </span>
        </div>
      </div>
    </Card>
  )
}

export default Home

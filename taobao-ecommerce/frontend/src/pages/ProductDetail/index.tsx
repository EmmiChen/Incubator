import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Row, 
  Col, 
  Image,
  Button,
  InputNumber,
  Tabs,
  Comment,
  Avatar,
  Rate,
  Breadcrumb,
  Card,
  message,
  Badge
} from 'antd'
import { 
  ShoppingCartOutlined, 
  HeartOutlined,
  StarFilled,
  FireOutlined,
  CarOutlined,
  SafetyCertificateOutlined,
  like
} from '@ant-design/icons'
import type { Product, Review } from '@/types'
import './ProductDetail.css'

// 模拟商品数据
const mockProduct: Product = {
  id: '1',
  name: 'iPhone 15 Pro Max 256GB 钛金属设计 全网通5G手机',
  description: 'iPhone 15 Pro Max 采用钛金属设计，配备 A17 Pro 芯片，支持操作按钮和灵动岛功能。',
  price: 9999,
  originalPrice: 10999,
  stock: 100,
  sales: 2345,
  rating: 4.9,
  reviewCount: 5823,
  images: [
    'https://picsum.photos/600/600?random=1',
    'https://picsum.photos/600/600?random=2',
    'https://picsum.photos/600/600?random=3',
    'https://picsum.photos/600/600?random=4',
  ],
  details: `
    <h3>产品介绍</h3>
    <p>iPhone 15 Pro Max 是苹果公司于 2023 年 9 月发布的旗舰智能手机，采用钛金属设计，更加坚固耐用。</p>
    <h3>主要特性</h3>
    <ul>
      <li>A17 Pro 芯片，性能强劲</li>
      <li>钛金属边框，更轻更耐用</li>
      <li>4800万像素主摄，支持5倍光学变焦</li>
      <li>USB-C 接口，支持 USB 3 传输</li>
      <li>操作按钮，可自定义快捷功能</li>
    </ul>
    <h3>规格参数</h3>
    <table>
      <tr><td>屏幕</td><td>6.7 英寸 Super Retina XDR</td></tr>
      <tr><td>芯片</td><td>A17 Pro</td></tr>
      <tr><td>存储</td><td>256GB</td></tr>
      <tr><td>电池</td><td>4422mAh</td></tr>
      <tr><td>重量</td><td>221g</td></tr>
    </table>
  `,
  categoryId: '1',
  shopId: '1',
  isActive: true,
  createdAt: '2024-01-01',
}

// 模拟评价数据
const mockReviews: Review[] = [
  {
    id: '1',
    userId: '1',
    user: { id: '1', username: '手机达人', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1', email: '', role: 'user', createdAt: '' },
    productId: '1',
    rating: 5,
    content: '手机非常棒！钛金属手感很好，系统流畅，拍照效果出色。物流也很快，包装完好。强烈推荐！',
    images: ['https://picsum.photos/200/200?random=20'],
    createdAt: '2024-02-01',
  },
  {
    id: '2',
    userId: '2',
    user: { id: '2', username: '数码爱好者', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2', email: '', role: 'user', createdAt: '' },
    productId: '1',
    rating: 5,
    content: '用了几天才来评价，各方面都很满意。屏幕显示效果很好，续航也不错。',
    createdAt: '2024-02-05',
  },
  {
    id: '3',
    userId: '3',
    user: { id: '3', username: '果粉一枚', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3', email: '', role: 'user', createdAt: '' },
    productId: '1',
    rating: 4,
    content: '整体不错，就是价格有点贵。不过产品确实很好用，系统流畅度没话说。',
    createdAt: '2024-02-10',
  },
]

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product] = useState<Product>(mockProduct)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [favorited, setFavorited] = useState(false)

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0

  const handleAddToCart = () => {
    message.success(`已添加 ${quantity} 件商品到购物车`)
  }

  const handleBuyNow = () => {
    navigate('/order/confirm')
  }

  return (
    <div className="product-detail-page animate-fade-in">
      {/* 面包屑 */}
      <Breadcrumb
        className="breadcrumb"
        items={[
          { title: <a onClick={() => navigate('/')}>首页</a> },
          { title: <a onClick={() => navigate('/products')}>商品列表</a> },
          { title: product.name },
        ]}
      />

      <Row gutter={40}>
        {/* 左侧图片 */}
        <Col xs={24} md={10}>
          <div className="image-section">
            <div className="main-image-wrapper">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                className="main-image"
              />
              {discount > 0 && (
                <Badge 
                  count={`${discount}折`} 
                  style={{ 
                    backgroundColor: '#ff6b6b',
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    fontSize: 16,
                  }}
                />
              )}
            </div>
            <div className="thumbnail-list">
              {product.images.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt="" />
                </div>
              ))}
            </div>
          </div>
        </Col>

        {/* 右侧信息 */}
        <Col xs={24} md={14}>
          <div className="info-section">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="price-info">
              <div className="current-price">
                <span className="price-label">活动价</span>
                <span className="price-value">¥{product.price.toLocaleString()}</span>
              </div>
              {product.originalPrice && (
                <div className="original-price">
                  <span className="price-label">原价</span>
                  <span className="price-del">¥{product.originalPrice.toLocaleString()}</span>
                </div>
              )}
              <div className="discount-tag">预估节省 ¥{(product.originalPrice! - product.price).toLocaleString()}</div>
            </div>

            <div className="stats-info">
              <div className="stat-item">
                <StarFilled style={{ color: '#faad14' }} />
                <span>{product.rating}</span>
              </div>
              <div className="stat-item">
                <span>销量 {product.sales.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span>评价 {product.reviewCount.toLocaleString()}</span>
              </div>
            </div>

            <div className="service-tags">
              <span><SafetyCertificateOutlined /> 7天无理由</span>
              <span><CarOutlined /> 急速发货</span>
              <span><SafetyCertificateOutlined /> 正品保障</span>
            </div>

            <div className="quantity-selector">
              <span className="label">数量</span>
              <InputNumber 
                min={1} 
                max={product.stock} 
                value={quantity}
                onChange={(v) => setQuantity(v || 1)}
                size="large"
              />
              <span className="stock">库存 {product.stock} 件</span>
            </div>

            <div className="action-buttons">
              <Button 
                type="primary" 
                size="large" 
                icon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                className="add-to-cart-btn"
              >
                加入购物车
              </Button>
              <Button 
                size="large" 
                type="primary"
                danger
                onClick={handleBuyNow}
                className="buy-now-btn"
              >
                立即购买
              </Button>
              <Button 
                size="large"
                icon={<HeartOutlined />}
                onClick={() => setFavorited(!favorited)}
                className={`favorite-btn ${favorited ? 'active' : ''}`}
              >
                {favorited ? '已收藏' : '收藏'}
              </Button>
            </div>

            {/* 承诺服务 */}
            <div className="service-promises">
              <h4>服务承诺</h4>
              <ul>
                <li>正品保证</li>
                <li>7天无理由退换</li>
                <li>48小时发货</li>
                <li>极速退款</li>
              </ul>
            </div>
          </div>
        </Col>
      </Row>

      {/* 商品详情和评价 */}
      <Tabs
        className="detail-tabs"
        items={[
          {
            key: 'detail',
            label: '商品详情',
            children: (
              <div 
                className="product-details"
                dangerouslySetInnerHTML={{ __html: product.details || '' }}
              />
            ),
          },
          {
            key: 'reviews',
            label: `商品评价 (${product.reviewCount})`,
            children: (
              <div className="reviews-section">
                <div className="review-summary">
                  <div className="rating-overview">
                    <span className="rating-number">{product.rating}</span>
                    <Rate disabled allowHalf defaultValue={product.rating} />
                    <span className="review-count">基于 {product.reviewCount} 条评价</span>
                  </div>
                </div>
                <div className="review-list">
                  {mockReviews.map((review) => (
                    <Comment
                      key={review.id}
                      author={review.user?.username}
                      avatar={<Avatar src={review.user?.avatar} />}
                      content={
                        <div>
                          <Rate disabled defaultValue={review.rating} />
                          <p>{review.content}</p>
                          {review.images && review.images.length > 0 && (
                            <div className="review-images">
                              {review.images.map((img, idx) => (
                                <img key={idx} src={img} alt="" />
                              ))}
                            </div>
                          )}
                        </div>
                      }
                      datetime={review.createdAt}
                    />
                  ))}
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}

export default ProductDetail

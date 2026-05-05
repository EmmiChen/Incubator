import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { 
  Row, 
  Col, 
  Card, 
  Select, 
  Pagination, 
  Breadcrumb,
  Spin,
  Badge,
  Button
} from 'antd'
import { 
  FilterOutlined, 
  SortAscendingOutlined,
  FireOutlined,
  StarFilled,
  ShoppingCartOutlined
} from '@ant-design/icons'
import type { Product, Category } from '@/types'
import './ProductList.css'

// 模拟数据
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
  {
    id: '9',
    name: '索尼 Sony WH-1000XM5 降噪耳机',
    price: 2699,
    originalPrice: 2999,
    stock: 180,
    sales: 3456,
    rating: 4.8,
    reviewCount: 8901,
    images: ['https://picsum.photos/400/400?random=9'],
    categoryId: '1',
    shopId: '9',
    isActive: true,
    createdAt: '2024-01-09',
  },
  {
    id: '10',
    name: '华为 MateBook X Pro 14英寸 轻薄本',
    price: 8999,
    originalPrice: 9999,
    stock: 90,
    sales: 1234,
    rating: 4.7,
    reviewCount: 2345,
    images: ['https://picsum.photos/400/400?random=10'],
    categoryId: '2',
    shopId: '10',
    isActive: true,
    createdAt: '2024-01-10',
  },
  {
    id: '11',
    name: '兰蔻 Lancôme 小黑瓶精华 50ml',
    price: 899,
    originalPrice: 999,
    stock: 200,
    sales: 5678,
    rating: 4.9,
    reviewCount: 12345,
    images: ['https://picsum.photos/400/400?random=11'],
    categoryId: '4',
    shopId: '11',
    isActive: true,
    createdAt: '2024-01-11',
  },
  {
    id: '12',
    name: '飞利浦 Philips 空气炸锅 6.2L',
    price: 599,
    originalPrice: 699,
    stock: 250,
    sales: 7890,
    rating: 4.6,
    reviewCount: 15678,
    images: ['https://picsum.photos/400/400?random=12'],
    categoryId: '5',
    shopId: '12',
    isActive: true,
    createdAt: '2024-01-12',
  },
]

const mockCategories: Category[] = [
  { id: '1', name: '手机数码', icon: '📱' },
  { id: '2', name: '电脑办公', icon: '💻' },
  { id: '3', name: '服饰鞋包', icon: '👗' },
  { id: '4', name: '美妆护肤', icon: '💄' },
  { id: '5', name: '家用电器', icon: '🏠' },
  { id: '6', name: '食品生鲜', icon: '🍎' },
  { id: '7', name: '母婴玩具', icon: '🧸' },
  { id: '8', name: '运动户外', icon: '⚽' },
]

const sortOptions = [
  { value: 'default', label: '综合排序' },
  { value: 'sales', label: '销量优先' },
  { value: 'price_asc', label: '价格从低到高' },
  { value: 'price_desc', label: '价格从高到低' },
  { value: 'rating', label: '评分优先' },
]

const ProductList = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [products] = useState<Product[]>(mockProducts)
  const [categories] = useState<Category[]>(mockCategories)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(12)
  const [sort, setSort] = useState('default')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categoryId = searchParams.get('categoryId')
  const keyword = searchParams.get('keyword')

  useEffect(() => {
    if (categoryId) {
      setSelectedCategory(categoryId)
    }
  }, [categoryId])

  const currentCategory = categories.find(c => c.id === selectedCategory)

  return (
    <div className="product-list-page">
      {/* 面包屑 */}
      <Breadcrumb
        className="breadcrumb"
        items={[
          { title: <a onClick={() => navigate('/')}>首页</a> },
          { title: currentCategory?.name || '商品列表' },
        ]}
      />

      {/* 筛选栏 */}
      <div className="filter-bar">
        <div className="filter-left">
          <span className="filter-label">分类：</span>
          <div className="category-chips">
            <Badge count={products.length} style={{ backgroundColor: '#52c41a' }}>
              <Button 
                type={selectedCategory === null ? 'primary' : 'default'}
                size="small"
                onClick={() => setSelectedCategory(null)}
              >
                全部
              </Button>
            </Badge>
            {categories.map((cat) => (
              <Badge key={cat.id} count={Math.floor(Math.random() * 100)} style={{ backgroundColor: '#52c41a' }}>
                <Button
                  type={selectedCategory === cat.id ? 'primary' : 'default'}
                  size="small"
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.icon} {cat.name}
                </Button>
              </Badge>
            ))}
          </div>
        </div>
        <div className="filter-right">
          <Select
            value={sort}
            onChange={setSort}
            options={sortOptions}
            style={{ width: 150 }}
            suffixIcon={<SortAscendingOutlined />}
          />
        </div>
      </div>

      {/* 商品列表 */}
      <Spin spinning={loading}>
        <Row gutter={[16, 16]} className="product-grid">
          {products.map((product) => (
            <Col xs={12} sm={12} md={8} lg={6} xl={4} key={product.id}>
              <Card
                hoverable
                className="product-card"
                cover={
                  <div className="product-image-wrapper">
                    <img
                      alt={product.name}
                      src={product.images[0]}
                      className="product-image"
                    />
                  </div>
                }
                actions={[
                  <ShoppingCartOutlined key="cart" onClick={(e) => {
                    e.stopPropagation();
                    // 添加购物车
                  }} />,
                ]}
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <Card.Meta
                  title={<span className="product-name">{product.name}</span>}
                  description={
                    <div className="product-info">
                      <div className="price-row">
                        <span className="current-price">¥{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="original-price">¥{product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                      <div className="meta-row">
                        <span className="sales">
                          <FireOutlined /> {product.sales.toLocaleString()}
                        </span>
                        <span className="rating">
                          <StarFilled style={{ color: '#faad14' }} /> {product.rating}
                        </span>
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Spin>

      {/* 分页 */}
      <div className="pagination-wrapper">
        <Pagination
          current={page}
          pageSize={pageSize}
          total={products.length}
          onChange={setPage}
          showSizeChanger={false}
          showTotal={(total) => `共 ${total} 件商品`}
        />
      </div>
    </div>
  )
}

export default ProductList

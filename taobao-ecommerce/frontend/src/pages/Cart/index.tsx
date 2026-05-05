import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Table, 
  Checkbox, 
  InputNumber, 
  Button, 
  Card,
  Empty,
  message,
  Modal
} from 'antd'
import { 
  DeleteOutlined, 
  ShoppingCartOutlined,
  HeartOutlined
} from '@ant-design/icons'
import type { Columns } from 'antd/es/table'
import type { CartItem } from '@/types'
import './Cart.css'

// 模拟购物车数据
const mockCartItems: (CartItem & { selected: boolean })[] = [
  {
    id: '1',
    userId: '1',
    productId: '1',
    quantity: 1,
    selected: true,
    createdAt: '2024-02-01',
    product: {
      id: '1',
      name: 'iPhone 15 Pro Max 256GB 钛金属设计 全网通5G手机',
      price: 9999,
      originalPrice: 10999,
      stock: 100,
      sales: 2345,
      rating: 4.9,
      reviewCount: 5823,
      images: ['https://picsum.photos/200/200?random=1'],
      categoryId: '1',
      shopId: '1',
      isActive: true,
      createdAt: '2024-01-01',
    },
  },
  {
    id: '2',
    userId: '1',
    productId: '2',
    quantity: 2,
    selected: true,
    createdAt: '2024-02-02',
    product: {
      id: '2',
      name: 'AirPods Pro 2 主动降噪无线蓝牙耳机',
      price: 1799,
      originalPrice: 1999,
      stock: 50,
      sales: 5678,
      rating: 4.8,
      reviewCount: 8901,
      images: ['https://picsum.photos/200/200?random=2'],
      categoryId: '1',
      shopId: '1',
      isActive: true,
      createdAt: '2024-01-02',
    },
  },
  {
    id: '3',
    userId: '1',
    productId: '3',
    quantity: 1,
    selected: false,
    createdAt: '2024-02-03',
    product: {
      id: '3',
      name: 'MacBook Pro 14英寸 M3 Pro芯片',
      price: 16999,
      originalPrice: 18999,
      stock: 30,
      sales: 1234,
      rating: 4.9,
      reviewCount: 3456,
      images: ['https://picsum.photos/200/200?random=3'],
      categoryId: '2',
      shopId: '2',
      isActive: true,
      createdAt: '2024-01-03',
    },
  },
]

const Cart = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState(mockCartItems)
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(
    items.filter(i => i.selected).map(i => i.id)
  )

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRowKeys(items.map(i => i.id))
      setItems(items.map(i => ({ ...i, selected: true })))
    } else {
      setSelectedRowKeys([])
      setItems(items.map(i => ({ ...i, selected: false })))
    }
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    setItems(items.map(i => 
      i.id === id ? { ...i, selected: checked } : i
    ))
    if (checked) {
      setSelectedRowKeys([...selectedRowKeys, id])
    } else {
      setSelectedRowKeys(selectedRowKeys.filter(k => k !== id))
    }
  }

  const handleQuantityChange = (id: string, quantity: number) => {
    setItems(items.map(i => 
      i.id === id ? { ...i, quantity } : i
    ))
  }

  const handleRemove = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要从购物车中删除这件商品吗？',
      onOk: () => {
        setItems(items.filter(i => i.id !== id))
        setSelectedRowKeys(selectedRowKeys.filter(k => k !== id))
        message.success('已删除')
      }
    })
  }

  const selectedItems = items.filter(i => selectedRowKeys.includes(i.id))
  const totalPrice = selectedItems.reduce(
    (sum, i) => sum + (i.product?.price || 0) * i.quantity, 
    0
  )
  const totalDiscount = selectedItems.reduce(
    (sum, i) => sum + ((i.product?.originalPrice || 0) - (i.product?.price || 0)) * i.quantity,
    0
  )

  const columns: Columns<CartItem & { selected: boolean }> = [
    {
      title: () => (
        <Checkbox
          checked={selectedRowKeys.length === items.length}
          indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < items.length}
          onChange={(e) => handleSelectAll(e.target.checked)}
        />
      ),
      key: 'select',
      width: 50,
      render: (_, record) => (
        <Checkbox
          checked={record.selected}
          onChange={(e) => handleSelectOne(record.id, e.target.checked)}
        />
      ),
    },
    {
      title: '商品信息',
      key: 'product',
      render: (_, record) => (
        <div className="product-cell">
          <img 
            src={record.product?.images[0]} 
            alt={record.product?.name}
            className="product-thumb"
            onClick={() => navigate(`/products/${record.productId}`)}
          />
          <div className="product-info">
            <h4 onClick={() => navigate(`/products/${record.productId}`)}>
              {record.product?.name}
            </h4>
            <span className="product-price">
              ¥{(record.product?.price || 0).toLocaleString()}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: '单价',
      key: 'price',
      width: 120,
      render: (_, record) => (
        <span className="price">
          ¥{(record.product?.price || 0).toLocaleString()}
        </span>
      ),
    },
    {
      title: '数量',
      key: 'quantity',
      width: 120,
      render: (_, record) => (
        <InputNumber
          min={1}
          max={record.product?.stock}
          value={record.quantity}
          onChange={(v) => handleQuantityChange(record.id, v || 1)}
        />
      ),
    },
    {
      title: '小计',
      key: 'subtotal',
      width: 120,
      render: (_, record) => (
        <span className="subtotal">
          ¥{((record.product?.price || 0) * record.quantity).toLocaleString()}
        </span>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      width: 100,
      render: (_, record) => (
        <div className="actions">
          <Button 
            type="text" 
            danger
            icon={<HeartOutlined />}
            onClick={() => message.info('已添加到收藏夹')}
          >
            移入收藏
          </Button>
          <Button 
            type="text" 
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleRemove(record.id)}
          >
            删除
          </Button>
        </div>
      ),
    },
  ]

  if (items.length === 0) {
    return (
      <Card className="cart-page">
        <Empty
          image={<ShoppingCartOutlined style={{ fontSize: 80, color: '#ccc' }} />}
          description="购物车是空的"
        >
          <Button type="primary" onClick={() => navigate('/')}>
            去逛逛
          </Button>
        </Empty>
      </Card>
    )
  }

  return (
    <div className="cart-page animate-fade-in">
      <Card title="购物车" className="cart-card">
        <Table
          columns={columns}
          dataSource={items}
          rowKey="id"
          pagination={false}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys as string[]),
          }}
        />
      </Card>

      <Card className="summary-card">
        <div className="summary-content">
          <div className="summary-left">
            <Checkbox
              checked={selectedRowKeys.length === items.length}
              indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < items.length}
              onChange={(e) => handleSelectAll(e.target.checked)}
            >
              全选
            </Checkbox>
            <span className="selected-count">
              已选 {selectedRowKeys.length} 件商品
            </span>
          </div>
          <div className="summary-right">
            <div className="price-row">
              <span>商品总价</span>
              <span className="total-price">
                ¥{totalPrice.toLocaleString()}
              </span>
            </div>
            <div className="discount-row">
              <span>共节省</span>
              <span className="total-discount">
                -¥{totalDiscount.toLocaleString()}
              </span>
            </div>
            <Button 
              type="primary" 
              size="large"
              className="checkout-btn"
              disabled={selectedItems.length === 0}
              onClick={() => navigate('/order/confirm')}
            >
              结算 ({selectedItems.length})
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Cart

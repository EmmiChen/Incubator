import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Row, Col, Form, Input, Button, Radio, message, Divider } from 'antd'
import { 
  EnvironmentOutlined, 
  PayCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons'
import './OrderConfirm.css'

// 模拟购物车数据
const mockSelectedItems = [
  {
    id: '1',
    product: {
      id: '1',
      name: 'iPhone 15 Pro Max 256GB 钛金属设计 全网通5G手机',
      images: ['https://picsum.photos/100/100?random=1'],
      price: 9999,
    },
    quantity: 1,
  },
  {
    id: '2',
    product: {
      id: '2',
      name: 'AirPods Pro 2 主动降噪无线蓝牙耳机',
      images: ['https://picsum.photos/100/100?random=2'],
      price: 1799,
    },
    quantity: 2,
  },
]

const mockAddress = {
  id: '1',
  receiver: '张三',
  phone: '13800138000',
  province: '北京市',
  city: '北京市',
  district: '朝阳区',
  detail: '建国路88号SOHO现代城',
}

const OrderConfirm = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [items] = useState(mockSelectedItems)
  const [address] = useState(mockAddress)
  const [loading, setLoading] = useState(false)

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 
    0
  )
  const freight = totalAmount >= 99 ? 0 : 10
  const discount = 50

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // 模拟创建订单
      await new Promise(resolve => setTimeout(resolve, 1500))
      message.success('订单创建成功！')
      navigate('/orders')
    } catch {
      message.error('订单创建失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="order-confirm-page animate-fade-in">
      <Row gutter={24}>
        {/* 左侧：地址和商品 */}
        <Col xs={24} md={16}>
          {/* 收货地址 */}
          <Card 
            title={
              <span>
                <EnvironmentOutlined /> 收货地址
              </span>
            }
            className="address-card"
            extra={<Button type="link">更换地址</Button>}
          >
            <div className="address-info">
              <div className="receiver">
                <span className="name">{address.receiver}</span>
                <span className="phone">{address.phone}</span>
              </div>
              <p className="address-text">
                {address.province} {address.city} {address.district} {address.detail}
              </p>
            </div>
          </Card>

          {/* 商品清单 */}
          <Card 
            title="商品清单" 
            className="items-card"
          >
            {items.map((item) => (
              <div key={item.id} className="order-item">
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name}
                  className="item-image"
                />
                <div className="item-info">
                  <h4>{item.product.name}</h4>
                  <p className="item-price">
                    ¥{item.product.price.toLocaleString()} × {item.quantity}
                  </p>
                </div>
                <div className="item-subtotal">
                  ¥{(item.product.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </Card>

          {/* 订单备注 */}
          <Card title="订单备注" className="remark-card">
            <Input.TextArea 
              placeholder="选填，可备注特殊需求（选填，对商家可见）"
              rows={2}
            />
          </Card>
        </Col>

        {/* 右侧：订单汇总 */}
        <Col xs={24} md={8}>
          <Card title="订单汇总" className="summary-card">
            <div className="summary-row">
              <span>商品总额</span>
              <span>¥{totalAmount.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>运费</span>
              <span>
                {freight === 0 ? (
                  <span className="free-freight">免运费</span>
                ) : (
                  `¥${freight}`
                )}
              </span>
            </div>
            <div className="summary-row discount">
              <span>优惠券</span>
              <span>-¥{discount}</span>
            </div>
            
            <Divider />
            
            <div className="summary-row total">
              <span>应付总额</span>
              <span className="total-price">
                ¥{(totalAmount + freight - discount).toLocaleString()}
              </span>
            </div>

            <Button 
              type="primary" 
              size="large" 
              block
              loading={loading}
              onClick={handleSubmit}
              className="submit-btn"
            >
              提交订单
            </Button>

            <div className="agreement">
              <ExclamationCircleOutlined />
              <span>
                点击提交订单即表示同意
                <a href="#">《用户协议》</a> 和 
                <a href="#">《隐私政策》</a>
              </span>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default OrderConfirm

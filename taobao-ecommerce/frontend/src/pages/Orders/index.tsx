import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Tabs, Table, Tag, Button, Modal, message, Empty } from 'antd'
import { 
  ClockCircleOutlined,
  CheckCircleOutlined,
  SendOutlined,
  CloseCircleOutlined
} from '@ant-design/icons'
import type { Columns } from 'antd/es/table'
import type { Order } from '@/types'
import './Orders.css'

// 模拟订单数据
const mockOrders: Order[] = [
  {
    id: '1',
    orderNo: 'TB202402010001',
    userId: '1',
    items: [
      { id: '1', orderId: '1', productId: '1', quantity: 1, price: 9999 },
    ],
    totalAmount: 9999,
    status: 'completed',
    createdAt: '2024-02-01',
    paidAt: '2024-02-01',
    shippedAt: '2024-02-02',
    deliveredAt: '2024-02-05',
  },
  {
    id: '2',
    orderNo: 'TB202402020001',
    userId: '1',
    items: [
      { id: '2', orderId: '2', productId: '2', quantity: 2, price: 1799 },
    ],
    totalAmount: 3598,
    status: 'shipped',
    createdAt: '2024-02-02',
    paidAt: '2024-02-02',
    shippedAt: '2024-02-03',
  },
  {
    id: '3',
    orderNo: 'TB202402030001',
    userId: '1',
    items: [
      { id: '3', orderId: '3', productId: '3', quantity: 1, price: 1499 },
    ],
    totalAmount: 1499,
    status: 'paid',
    createdAt: '2024-02-03',
    paidAt: '2024-02-03',
  },
  {
    id: '4',
    orderNo: 'TB202402040001',
    userId: '1',
    items: [
      { id: '4', orderId: '4', productId: '4', quantity: 1, price: 899 },
    ],
    totalAmount: 899,
    status: 'pending',
    createdAt: '2024-02-04',
  },
]

const statusConfig: Record<string, { color: string; text: string; icon: any }> = {
  pending: { color: 'orange', text: '待付款', icon: ClockCircleOutlined },
  paid: { color: 'blue', text: '待发货', icon: CheckCircleOutlined },
  shipped: { color: 'cyan', text: '已发货', icon: SendOutlined },
  delivered: { color: 'green', text: '已收货', icon: CheckCircleOutlined },
  completed: { color: 'green', text: '已完成', icon: CheckCircleOutlined },
  cancelled: { color: 'red', text: '已取消', icon: CloseCircleOutlined },
}

const Orders = () => {
  const navigate = useNavigate()
  const [orders] = useState<Order[]>(mockOrders)
  const [activeTab, setActiveTab] = useState('all')

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(o => o.status === activeTab)

  const handleCancel = (orderId: string) => {
    Modal.confirm({
      title: '确认取消订单',
      content: '确定要取消这个订单吗？',
      onOk: () => {
        message.success('订单已取消')
      }
    })
  }

  const handleConfirm = (orderId: string) => {
    Modal.confirm({
      title: '确认收货',
      content: '请确认您已收到商品',
      onOk: () => {
        message.success('已确认收货')
      }
    })
  }

  const columns: Columns<Order> = [
    {
      title: '商品',
      key: 'products',
      render: (_, record) => (
        <div className="order-products">
          <span className="order-no">订单号: {record.orderNo}</span>
          <div className="product-list">
            {record.items.map((item) => (
              <div key={item.id} className="product-item">
                <span>商品 #{item.productId}</span>
                <span>× {item.quantity}</span>
                <span>¥{item.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: '订单金额',
      key: 'amount',
      width: 120,
      render: (_, record) => (
        <span className="order-amount">
          ¥{record.totalAmount.toLocaleString()}
        </span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const config = statusConfig[status]
        const Icon = config.icon
        return (
          <Tag color={config.color} icon={<Icon />}>
            {config.text}
          </Tag>
        )
      },
    },
    {
      title: '时间',
      key: 'time',
      width: 150,
      render: (_, record) => (
        <div className="order-time">
          <p>下单: {record.createdAt}</p>
          {record.paidAt && <p>支付: {record.paidAt}</p>}
          {record.shippedAt && <p>发货: {record.shippedAt}</p>}
        </div>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <div className="order-actions">
          {record.status === 'pending' && (
            <>
              <Button type="primary" size="small">去付款</Button>
              <Button size="small" onClick={() => handleCancel(record.id)}>取消</Button>
            </>
          )}
          {record.status === 'shipped' && (
            <Button type="primary" size="small" onClick={() => handleConfirm(record.id)}>
              确认收货
            </Button>
          )}
          {record.status === 'completed' && (
            <Button type="link" size="small">查看详情</Button>
          )}
        </div>
      ),
    },
  ]

  const tabItems = [
    { key: 'all', label: `全部订单 (${orders.length})` },
    { key: 'pending', label: `待付款 (${orders.filter(o => o.status === 'pending').length})` },
    { key: 'paid', label: `待发货 (${orders.filter(o => o.status === 'paid').length})` },
    { key: 'shipped', label: `已发货 (${orders.filter(o => o.status === 'shipped').length})` },
    { key: 'completed', label: `已完成 (${orders.filter(o => o.status === 'completed').length})` },
  ]

  return (
    <div className="orders-page animate-fade-in">
      <Card>
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          items={tabItems}
        />
        
        {filteredOrders.length === 0 ? (
          <Empty description="暂无订单" />
        ) : (
          <Table
            columns={columns}
            dataSource={filteredOrders}
            rowKey="id"
            pagination={false}
          />
        )}
      </Card>
    </div>
  )
}

export default Orders

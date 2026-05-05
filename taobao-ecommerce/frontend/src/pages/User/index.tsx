import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Tabs, Table, Empty, Button, Tag, Avatar, Descriptions, Form, Input, message } from 'antd'
import { 
  UserOutlined, 
  EnvironmentOutlined,
  HistoryOutlined,
  HeartOutlined,
  ShopOutlined
} from '@ant-design/icons'
import type { Columns } from 'antd/es/table'
import type { Order, Address } from '@/types'
import './User.css'

// 模拟用户数据
const mockUser = {
  id: '1',
  username: '张三',
  email: 'zhangsan@example.com',
  phone: '138****8888',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  role: 'user',
  createdAt: '2024-01-01',
}

const mockAddresses: Address[] = [
  {
    id: '1',
    userId: '1',
    receiver: '张三',
    phone: '13800138000',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国路88号SOHO现代城',
    isDefault: true,
  },
  {
    id: '2',
    userId: '1',
    receiver: '李四',
    phone: '13900139000',
    province: '上海市',
    city: '上海市',
    district: '浦东新区',
    detail: '世纪大道100号',
    isDefault: false,
  },
]

const mockOrders: Order[] = [
  {
    id: '1',
    orderNo: 'TB202402010001',
    userId: '1',
    items: [],
    totalAmount: 9999,
    status: 'completed',
    createdAt: '2024-02-01',
  },
  {
    id: '2',
    orderNo: 'TB202402020001',
    userId: '1',
    items: [],
    totalAmount: 3598,
    status: 'shipped',
    createdAt: '2024-02-02',
  },
]

const statusMap: Record<string, { color: string; text: string }> = {
  pending: { color: 'orange', text: '待付款' },
  paid: { color: 'blue', text: '待发货' },
  shipped: { color: 'cyan', text: '已发货' },
  delivered: { color: 'green', text: '已完成' },
  completed: { color: 'green', text: '已完成' },
  cancelled: { color: 'red', text: '已取消' },
}

const User = () => {
  const navigate = useNavigate()
  const [user] = useState(mockUser)
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm()

  const orderColumns: Columns<Order> = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
    },
    {
      title: '订单金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => `¥${amount.toLocaleString()}`,
    },
    {
      title: '订单状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusMap[status]?.color}>{statusMap[status]?.text}</Tag>
      ),
    },
    {
      title: '下单时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'actions',
      render: () => (
        <Button type="link" onClick={() => navigate('/orders')}>
          查看详情
        </Button>
      ),
    },
  ]

  const tabItems = [
    {
      key: 'profile',
      label: (
        <span>
          <UserOutlined /> 个人资料
        </span>
      ),
      children: (
        <div className="profile-section">
          <div className="profile-header">
            <Avatar size={80} src={user.avatar} />
            <div className="profile-info">
              <h2>{user.username}</h2>
              <p>{user.email}</p>
            </div>
            <Button onClick={() => setEditing(!editing)}>
              {editing ? '取消' : '编辑资料'}
            </Button>
          </div>
          
          <Form 
            form={form} 
            layout="vertical"
            className="profile-form"
          >
            <Descriptions bordered column={1}>
              <Descriptions.Item label="用户名">{user.username}</Descriptions.Item>
              <Descriptions.Item label="邮箱">{user.email}</Descriptions.Item>
              <Descriptions.Item label="手机号">{user.phone}</Descriptions.Item>
              <Descriptions.Item label="注册时间">{user.createdAt}</Descriptions.Item>
            </Descriptions>
          </Form>
        </div>
      ),
    },
    {
      key: 'addresses',
      label: (
        <span>
          <EnvironmentOutlined /> 收货地址
        </span>
      ),
      children: (
        <div className="addresses-section">
          {mockAddresses.map((addr) => (
            <Card key={addr.id} size="small" className="address-card">
              <div className="address-content">
                <div className="address-info">
                  <p className="receiver">
                    {addr.receiver} {addr.phone}
                    {addr.isDefault && <Tag color="red" className="default-tag">默认</Tag>}
                  </p>
                  <p className="address-text">
                    {addr.province} {addr.city} {addr.district} {addr.detail}
                  </p>
                </div>
                <div className="address-actions">
                  <Button type="link">编辑</Button>
                  <Button type="link" danger>删除</Button>
                </div>
              </div>
            </Card>
          ))}
          <Button type="dashed" block className="add-address-btn">
            + 添加新地址
          </Button>
        </div>
      ),
    },
    {
      key: 'orders',
      label: (
        <span>
          <HistoryOutlined /> 我的订单
        </span>
      ),
      children: (
        <div className="orders-section">
          <Table
            columns={orderColumns}
            dataSource={mockOrders}
            rowKey="id"
            pagination={false}
          />
        </div>
      ),
    },
    {
      key: 'favorites',
      label: (
        <span>
          <HeartOutlined /> 我的收藏
        </span>
      ),
      children: (
        <div className="favorites-section">
          <Button 
            type="primary" 
            onClick={() => navigate('/favorites')}
            className="manage-favorites-btn"
          >
            管理收藏
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="user-page animate-fade-in">
      <Card className="user-card">
        <Tabs items={tabItems} tabPosition="left" />
      </Card>
    </div>
  )
}

export default User

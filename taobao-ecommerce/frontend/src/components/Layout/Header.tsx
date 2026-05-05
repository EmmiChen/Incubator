import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Input, Dropdown, Avatar, Badge, Space, message } from 'antd'
import { 
  ShoppingCartOutlined, 
  HeartOutlined, 
  UserOutlined, 
  LogoutOutlined,
  ShopOutlined 
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { categoryApi } from '@/api'
import type { Category } from '@/types'
import './Header.css'

const Header = () => {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [categories, setCategories] = useState<Category[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  
  const isAuthenticated = location.pathname !== '/login' && location.pathname !== '/register'
  
  // 模拟用户数据
  const user = {
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const res = await categoryApi.list()
      setCategories(res.data)
    } catch {
      console.log('加载分类失败')
    }
  }

  const handleSearch = () => {
    if (searchKeyword.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(searchKeyword)}`)
    }
  }

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'orders',
      icon: <ShopOutlined />,
      label: '我的订单',
      onClick: () => navigate('/orders')
    },
    {
      key: 'favorites',
      icon: <HeartOutlined />,
      label: '我的收藏',
      onClick: () => navigate('/favorites')
    },
    { type: 'divider' },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => navigate('/user')
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ]

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">🛒</span>
          <span className="logo-text">精选商城</span>
        </Link>

        {/* 分类导航 */}
        <nav className="nav-categories">
          <Link to="/" className="nav-item">首页</Link>
          {categories.slice(0, 6).map((cat) => (
            <Link 
              key={cat.id} 
              to={`/products?categoryId=${cat.id}`}
              className="nav-item"
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        {/* 搜索框 */}
        <div className="search-box">
          <Input.Search
            placeholder="搜索商品..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onSearch={handleSearch}
            enterButton
            size="large"
            className="search-input"
          />
        </div>

        {/* 用户菜单 */}
        <div className="header-actions">
          <Link to="/favorites" className="action-item">
            <HeartOutlined />
            <span>收藏</span>
          </Link>
          
          <Link to="/cart" className="action-item">
            <Badge count={3} size="small">
              <ShoppingCartOutlined />
            </Badge>
            <span>购物车</span>
          </Link>

          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div className="user-info">
              <Avatar size={32} src={user.avatar} icon={<UserOutlined />} />
              <span className="username">{user.username}</span>
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  )
}

export default Header

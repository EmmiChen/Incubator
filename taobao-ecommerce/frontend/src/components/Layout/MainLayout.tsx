import { useState, useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Layout, FloatButton, Badge } from 'antd'
import Header from './Header'
import Footer from './Footer'
import { useCartStore } from '@/stores/cartStore'

const { Content } = Layout

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const { items, fetchCart } = useCartStore()
  
  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Content style={{ padding: '24px 0', minHeight: 'calc(100vh - 140px)' }}>
        <div style={{ 
          maxWidth: 1200, 
          margin: '0 auto', 
          padding: '0 16px' 
        }}>
          <Outlet />
        </div>
      </Content>
      <Footer />
      
      {/* 购物车悬浮按钮 */}
      <FloatButton
        badge={{ count: cartCount }}
        type="primary"
        icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
        }
        onClick={() => navigate('/cart')}
        style={{ right: 24, bottom: 80 }}
      />
    </Layout>
  )
}

export default MainLayout

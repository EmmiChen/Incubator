import { Spin } from 'antd'

const Loading = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f5f5f5'
    }}>
      <Spin size="large" tip="加载中..." />
    </div>
  )
}

export default Loading

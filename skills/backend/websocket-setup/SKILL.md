# WebSocket Setup

WebSocket 设置助手，快速配置实时通信。

## 用途
- 配置 WebSocket 服务器
- 生成客户端代码
- 实现心跳机制
- 处理断线重连

## 使用方法

### 1. 生成服务器代码
```javascript
const generator = new WebSocketSetup();

const serverCode = await generator.generateServer({
  framework: 'ws',  // ws | socket.io
  authentication: true,
  rooms: ['chat', 'notifications']
});
```

### 2. 生成客户端代码
```javascript
const clientCode = await generator.generateClient({
  framework: 'react',
  autoReconnect: true,
  heartbeat: true
});
```

## 框架支持

| 框架 | 说明 |
|------|------|
| ws | 原生 WebSocket |
| socket.io | Socket.IO |
| primus | 统一封装 |

## 触发关键词
- "WebSocket"
- "实时通信"
- "websocket"
- "长连接"

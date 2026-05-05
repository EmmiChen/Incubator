# 精选商城 - 电商系统

> 一个现代化的 B2C 电商系统，参考淘宝设计，功能完整、界面精美。

## 项目简介

这是一个使用 React + Node.js 构建的完整电商系统，包含：

- **用户端**：商品浏览、搜索、购物车、订单管理、个人中心
- **卖家端**：商品管理、订单处理
- **系统功能**：用户认证、收藏、评价

## 技术栈

### 前端
- React 18 + TypeScript
- Ant Design 5
- React Router 6
- Zustand (状态管理)
- Axios (HTTP 客户端)
- Vite (构建工具)

### 后端
- Node.js + Express
- TypeScript
- JWT 认证
- 内存数据存储

## 项目结构

```
taobao-ecommerce/
├── frontend/          # 前端项目
│   ├── src/
│   │   ├── api/      # API 请求
│   │   ├── components/# 公共组件
│   │   ├── pages/     # 页面组件
│   │   ├── stores/    # 状态管理
│   │   └── types/     # TypeScript 类型
│   └── package.json
│
├── backend/           # 后端项目
│   ├── src/
│   │   ├── routes/   # API 路由
│   │   ├── data/     # 数据存储
│   │   └── app.ts    # 应用入口
│   └── package.json
│
└── docs/              # 项目文档
    ├── REQUIREMENTS.md  # 需求文档
    └── ARCHITECTURE.md  # 架构文档
```

## 快速开始

### 安装依赖

```bash
# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

### 启动开发服务器

```bash
# 终端 1: 启动后端
cd backend
npm run dev

# 终端 2: 启动前端
cd frontend
npm run dev
```

### 访问项目

- 前端: http://localhost:3000
- 后端: http://localhost:3001
- API: http://localhost:3001/api

### 演示账号

- 用户名: demo
- 密码: 123456

## 功能列表

### 用户端功能

- [x] 首页展示（Banner、分类导航、商品推荐）
- [x] 商品列表（分类筛选、排序、分页）
- [x] 商品详情（图片轮播、SKU选择、评价列表）
- [x] 搜索功能（关键词搜索、智能推荐）
- [x] 购物车（添加、删除、数量修改、结算）
- [x] 收藏夹（添加、删除、批量管理）
- [x] 订单确认（地址选择、支付方式）
- [x] 订单列表（状态筛选、订单详情）
- [x] 个人中心（资料编辑、收货地址管理）

### 系统功能

- [x] 用户认证（登录、注册、JWT）
- [x] 响应式设计（适配移动端）
- [x] 状态管理（Zustand）
- [x] API 代理（开发环境）

## 页面预览

### 首页
- Banner 轮播图
- 分类快速入口
- 热门商品推荐
- 猜你喜欢

### 商品列表
- 分类筛选
- 排序选项
- 商品卡片展示
- 分页导航

### 商品详情
- 图片画廊
- 价格信息
- 规格选择
- 商品评价
- 服务承诺

### 购物车
- 商品列表
- 数量修改
- 全选/取消
- 价格汇总

### 订单确认
- 收货地址
- 商品清单
- 订单备注
- 支付方式

## 开发说明

### 前端开发

```bash
# 代码检查
npm run lint

# 代码格式化
npm run format

# 构建生产版本
npm run build
```

### 后端开发

```bash
# TypeScript 编译
npm run build

# 启动生产服务
npm start
```

## 测试数据

项目包含丰富的测试数据：
- 8 个商品分类
- 8+ 商品
- 示例订单
- 评价数据

## 未来规划

- [ ] 添加数据库支持（PostgreSQL）
- [ ] 实现完整的支付流程
- [ ] 添加商品评论功能
- [ ] 实现消息通知系统
- [ ] 添加搜索建议
- [ ] 优化移动端体验
- [ ] 添加单元测试

## 许可证

MIT License

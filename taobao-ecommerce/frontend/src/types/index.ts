// 用户类型
export interface User {
  id: string
  username: string
  email: string
  phone?: string
  avatar?: string
  role: 'user' | 'admin' | 'seller'
  createdAt: string
}

// 商品分类
export interface Category {
  id: string
  name: string
  icon?: string
  parentId?: string
  children?: Category[]
  productCount?: number
}

// 商品 SKU
export interface ProductSku {
  id: string
  name: string
  price: number
  stock: number
  specs: Record<string, string>
}

// 商品
export interface Product {
  id: string
  name: string
  description?: string
  price: number
  originalPrice?: number
  stock: number
  sales: number
  rating: number
  reviewCount: number
  images: string[]
  details?: string
  categoryId: string
  category?: Category
  shopId: string
  shop?: Shop
  skus?: ProductSku[]
  isActive: boolean
  createdAt: string
}

// 店铺
export interface Shop {
  id: string
  name: string
  logo?: string
  description?: string
  rating: number
  productCount: number
  sales: number
}

// 收货地址
export interface Address {
  id: string
  userId: string
  receiver: string
  phone: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}

// 购物车项
export interface CartItem {
  id: string
  userId: string
  productId: string
  product?: Product
  quantity: number
  selected: boolean
  createdAt: string
}

// 订单状态
export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'completed' | 'cancelled'

// 订单
export interface Order {
  id: string
  orderNo: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  address?: Address
  remark?: string
  createdAt: string
  paidAt?: string
  shippedAt?: string
  deliveredAt?: string
}

// 订单项
export interface OrderItem {
  id: string
  orderId: string
  productId: string
  product?: Product
  quantity: number
  price: number
  specs?: string
}

// 评价
export interface Review {
  id: string
  userId: string
  user?: User
  productId: string
  rating: number
  content: string
  images?: string[]
  createdAt: string
}

// 收藏
export interface Favorite {
  id: string
  userId: string
  productId: string
  product?: Product
  createdAt: string
}

// API 响应
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

// 分页
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 搜索参数
export interface SearchParams {
  keyword?: string
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  sort?: 'price_asc' | 'price_desc' | 'sales' | 'rating'
  page?: number
  pageSize?: number
}

import { v4 as uuidv4 } from 'uuid'

// User 类型
export interface User {
  id: string
  username: string
  email: string
  password: string
  phone?: string
  avatar?: string
  role: 'user' | 'admin' | 'seller'
  createdAt: string
  updatedAt: string
}

// Product 类型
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
  shopId: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// Category 类型
export interface Category {
  id: string
  name: string
  icon?: string
  parentId?: string
  sort: number
  isActive: boolean
  createdAt: string
}

// CartItem 类型
export interface CartItem {
  id: string
  userId: string
  productId: string
  quantity: number
  createdAt: string
}

// Order 类型
export interface Order {
  id: string
  orderNo: string
  userId: string
  totalAmount: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'completed' | 'cancelled'
  addressId: string
  remark?: string
  createdAt: string
  paidAt?: string
  shippedAt?: string
  deliveredAt?: string
}

// OrderItem 类型
export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
}

// Address 类型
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
  createdAt: string
}

// Favorite 类型
export interface Favorite {
  id: string
  userId: string
  productId: string
  createdAt: string
}

// Review 类型
export interface Review {
  id: string
  userId: string
  productId: string
  rating: number
  content: string
  images?: string[]
  createdAt: string
}

// 初始化数据
export const users: User[] = [
  {
    id: '1',
    username: 'demo',
    email: 'demo@example.com',
    password: '$2a$10$X5K2QK5K2QK5K2QK5K2QK.', // 123456
    role: 'user',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  }
]

export const categories: Category[] = [
  { id: '1', name: '手机数码', icon: '📱', sort: 1, isActive: true, createdAt: '2024-01-01' },
  { id: '2', name: '电脑办公', icon: '💻', sort: 2, isActive: true, createdAt: '2024-01-01' },
  { id: '3', name: '服饰鞋包', icon: '👗', sort: 3, isActive: true, createdAt: '2024-01-01' },
  { id: '4', name: '美妆护肤', icon: '💄', sort: 4, isActive: true, createdAt: '2024-01-01' },
  { id: '5', name: '家用电器', icon: '🏠', sort: 5, isActive: true, createdAt: '2024-01-01' },
  { id: '6', name: '食品生鲜', icon: '🍎', sort: 6, isActive: true, createdAt: '2024-01-01' },
  { id: '7', name: '母婴玩具', icon: '🧸', sort: 7, isActive: true, createdAt: '2024-01-01' },
  { id: '8', name: '运动户外', icon: '⚽', sort: 8, isActive: true, createdAt: '2024-01-01' },
]

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB 钛金属设计 全网通5G手机',
    description: 'iPhone 15 Pro Max 采用钛金属设计，配备 A17 Pro 芯片',
    price: 9999,
    originalPrice: 10999,
    stock: 100,
    sales: 2345,
    rating: 4.9,
    reviewCount: 5823,
    images: ['https://picsum.photos/600/600?random=1'],
    details: '<h3>产品介绍</h3><p>iPhone 15 Pro Max 是苹果公司于 2023 年 9 月发布的旗舰智能手机。</p>',
    categoryId: '1',
    shopId: '1',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'MacBook Pro 14英寸 M3 Pro芯片 16+512GB',
    description: 'MacBook Pro 14英寸搭载M3 Pro芯片，性能强劲',
    price: 16999,
    originalPrice: 18999,
    stock: 50,
    sales: 1234,
    rating: 4.8,
    reviewCount: 3456,
    images: ['https://picsum.photos/600/600?random=2'],
    categoryId: '2',
    shopId: '2',
    isActive: true,
    createdAt: '2024-01-02',
    updatedAt: '2024-01-02',
  },
  {
    id: '3',
    name: 'Nike Air Jordan 1 复古篮球鞋 黑白配色',
    description: '经典AJ1篮球鞋，时尚百搭',
    price: 1499,
    originalPrice: 1699,
    stock: 200,
    sales: 5678,
    rating: 4.7,
    reviewCount: 8901,
    images: ['https://picsum.photos/600/600?random=3'],
    categoryId: '3',
    shopId: '3',
    isActive: true,
    createdAt: '2024-01-03',
    updatedAt: '2024-01-03',
  },
  {
    id: '4',
    name: 'SK-II 护肤精华露 神仙水 230ml',
    description: '护肤精华露，焕活肌肤',
    price: 899,
    originalPrice: 999,
    stock: 150,
    sales: 3456,
    rating: 4.9,
    reviewCount: 12345,
    images: ['https://picsum.photos/600/600?random=4'],
    categoryId: '4',
    shopId: '4',
    isActive: true,
    createdAt: '2024-01-04',
    updatedAt: '2024-01-04',
  },
  {
    id: '5',
    name: '戴森 Dyson V15 吸尘器 智能无绳手持',
    description: '戴森旗舰吸尘器，强劲吸力',
    price: 4999,
    originalPrice: 5499,
    stock: 80,
    sales: 987,
    rating: 4.8,
    reviewCount: 2345,
    images: ['https://picsum.photos/600/600?random=5'],
    categoryId: '5',
    shopId: '5',
    isActive: true,
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05',
  },
  {
    id: '6',
    name: '智利进口车厘子JJ级 2斤礼盒装',
    description: '新鲜智利车厘子，个大饱满',
    price: 99,
    originalPrice: 129,
    stock: 500,
    sales: 12345,
    rating: 4.6,
    reviewCount: 45678,
    images: ['https://picsum.photos/600/600?random=6'],
    categoryId: '6',
    shopId: '6',
    isActive: true,
    createdAt: '2024-01-06',
    updatedAt: '2024-01-06',
  },
  {
    id: '7',
    name: '乐高 LEGO 星球大战千年隼号积木',
    description: '经典乐高星球大战系列',
    price: 1699,
    originalPrice: 1899,
    stock: 120,
    sales: 2345,
    rating: 4.9,
    reviewCount: 5678,
    images: ['https://picsum.photos/600/600?random=7'],
    categoryId: '7',
    shopId: '7',
    isActive: true,
    createdAt: '2024-01-07',
    updatedAt: '2024-01-07',
  },
  {
    id: '8',
    name: 'Adidas Ultraboost 22 跑步鞋 透气缓震',
    description: 'Adidas旗舰跑鞋，Boost缓震科技',
    price: 799,
    originalPrice: 999,
    stock: 300,
    sales: 4567,
    rating: 4.7,
    reviewCount: 7890,
    images: ['https://picsum.photos/600/600?random=8'],
    categoryId: '8',
    shopId: '8',
    isActive: true,
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
  },
]

export const cartItems: CartItem[] = []
export const orders: Order[] = []
export const orderItems: OrderItem[] = []
export const addresses: Address[] = [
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
    createdAt: '2024-01-01',
  }
]
export const favorites: Favorite[] = []
export const reviews: Review[] = []

export function generateId(): string {
  return uuidv4()
}

import client from './client'
import type { 
  Product, Category, CartItem, Order, Address, 
  Favorite, User, SearchParams, PaginatedResponse 
} from '@/types'

// 认证 API
export const authApi = {
  login: (data: { username: string; password: string }) =>
    client.post<{ token: string; user: User }>('/auth/login', data),
  register: (data: { username: string; email: string; password: string }) =>
    client.post<{ token: string; user: User }>('/auth/register', data),
  getMe: () => client.get<User>('/auth/me'),
}

// 商品 API
export const productApi = {
  list: (params?: SearchParams) =>
    client.get<PaginatedResponse<Product>>('/products', { params }),
  detail: (id: string) =>
    client.get<Product>(`/products/${id}`),
  search: (keyword: string, params?: Partial<SearchParams>) =>
    client.get<PaginatedResponse<Product>>('/products/search', { 
      params: { keyword, ...params } 
    }),
  recommend: () =>
    client.get<Product[]>('/products/recommend'),
  hot: () =>
    client.get<Product[]>('/products/hot'),
}

// 分类 API
export const categoryApi = {
  list: () => client.get<Category[]>('/categories'),
  detail: (id: string) => client.get<Category>(`/categories/${id}`),
  products: (id: string, params?: Partial<SearchParams>) =>
    client.get<PaginatedResponse<Product>>(`/categories/${id}/products`, { params }),
}

// 购物车 API
export const cartApi = {
  getCart: () => client.get<CartItem[]>('/cart'),
  addItem: (data: { productId: string; quantity: number }) =>
    client.post<CartItem>('/cart', data),
  updateItem: (id: string, data: { quantity: number }) =>
    client.put<CartItem>(`/cart/${id}`, data),
  removeItem: (id: string) => client.delete(`/cart/${id}`),
  selectItem: (id: string, selected: boolean) =>
    client.put(`/cart/${id}/select`, { selected }),
  clearCart: () => client.delete('/cart'),
}

// 订单 API
export const orderApi = {
  list: (params?: { status?: string; page?: number; pageSize?: number }) =>
    client.get<PaginatedResponse<Order>>('/orders', { params }),
  detail: (id: string) => client.get<Order>(`/orders/${id}`),
  create: (data: { addressId: string; remark?: string }) =>
    client.post<Order>('/orders', data),
  cancel: (id: string) => client.put(`/orders/${id}/cancel`),
}

// 用户 API
export const userApi = {
  getProfile: () => client.get<User>('/users/profile'),
  updateProfile: (data: Partial<User>) => client.put<User>('/users/profile', data),
  getAddresses: () => client.get<Address[]>('/users/addresses'),
  addAddress: (data: Omit<Address, 'id' | 'userId'>) =>
    client.post<Address>('/users/addresses', data),
  updateAddress: (id: string, data: Partial<Address>) =>
    client.put<Address>(`/users/addresses/${id}`, data),
  deleteAddress: (id: string) => client.delete(`/users/addresses/${id}`),
  getFavorites: () => client.get<Favorite[]>('/users/favorites'),
  addFavorite: (productId: string) =>
    client.post<Favorite>('/users/favorites', { productId }),
  removeFavorite: (id: string) => client.delete(`/users/favorites/${id}`),
}

// 评价 API
export const reviewApi = {
  list: (productId: string, page = 1) =>
    client.get<{ items: any[]; total: number }>(`/products/${productId}/reviews`, { 
      params: { page } 
    }),
}

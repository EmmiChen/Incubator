export interface Skill {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  author: string
  version: string
  installs: number
  rating: number
  createdAt: string
  updatedAt: string
  icon?: string
  readme?: string
}

export interface Category {
  id: string
  name: string
  icon: string
  count: number
  description: string
  color: string
}

export interface Stats {
  total: number
  categories: number
  developers: number
  recent: number
  popularTags: { name: string; count: number }[]
  categoryStats: { category: string; count: number }[]
}

export interface ApiResponse<T> {
  code: number
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  favorites: string[]
  createdAt: string
}

export type SortOption = 'installs' | 'rating' | 'recent' | 'name'
export type SortOrder = 'asc' | 'desc'

export interface FilterState {
  category: string | null
  tags: string[]
  search: string
  sort: SortOption
  order: SortOrder
}

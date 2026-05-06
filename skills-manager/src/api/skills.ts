import { apiClient } from './client'
import type { Category, Stats, FlatSkill } from '@/types'

// 分类名称映射
const CATEGORY_NAMES: Record<string, string> = {
  'cat-ai-ml': 'AI/ML',
  'cat-devops': 'DevOps',
  'cat-frontend': 'Frontend',
  'cat-backend': 'Backend',
  'cat-productivity': 'Productivity',
}

// 后端返回的 skill 结构
interface BackendSkill {
  id: string
  name: string
  description: string
  categoryId: string
  category?: { id: string; name: string }
  tags: { id: string; name: string }[]
  author: string
  version: string
  installs: number
  rating: number
  icon?: string
  readme?: string
  createdAt: string
  updatedAt: string
}

// 将后端返回的嵌套结构转换为前端扁平结构
function transformSkill(skill: BackendSkill): FlatSkill {
  return {
    id: skill.id,
    name: skill.name,
    description: skill.description,
    category: skill.category?.name || CATEGORY_NAMES[skill.categoryId] || skill.categoryId,
    tags: skill.tags?.map(t => t.name) || [],
    author: skill.author,
    version: skill.version,
    installs: skill.installs,
    rating: skill.rating,
    createdAt: skill.createdAt,
    updatedAt: skill.updatedAt,
    icon: skill.icon,
    readme: skill.readme,
  }
}

// Mock data for development when API is not available
const mockCategories: Category[] = [
  { id: 'cat-ai-ml', name: 'AI/ML', icon: '🤖', description: '人工智能与机器学习', color: 'from-blue-500 to-cyan-500' },
  { id: 'cat-devops', name: 'DevOps', icon: '🚀', description: '开发运维与自动化', color: 'from-green-500 to-emerald-500' },
  { id: 'cat-frontend', name: 'Frontend', icon: '🎨', description: '前端开发框架', color: 'from-purple-500 to-pink-500' },
  { id: 'cat-backend', name: 'Backend', icon: '⚙️', description: '后端开发服务', color: 'from-orange-500 to-amber-500' },
  { id: 'cat-productivity', name: 'Productivity', icon: '⚡', description: '效率工具与工作流', color: 'from-yellow-500 to-orange-500' },
]

const mockSkills: FlatSkill[] = [
  { id: '1', name: 'code-review-assistant', description: '智能代码审查助手，自动检测代码质量问题、安全漏洞和最佳实践违规', category: 'Productivity', tags: ['code-review', 'quality', 'security'], author: 'CodeBuddy', version: '1.0.0', installs: 15420, rating: 4.9, createdAt: '2024-01-15', updatedAt: '2024-03-20' },
  { id: '2', name: 'ai-ml-agent', description: '机器学习工作流自动化，支持模型训练、评估和部署全流程', category: 'AI/ML', tags: ['machine-learning', 'automation', 'mlops'], author: 'AI Labs', version: '2.1.0', installs: 12350, rating: 4.8, createdAt: '2024-02-10', updatedAt: '2024-03-18' },
  { id: '3', name: 'devops-agent', description: 'DevOps 自动化引擎，集成 CI/CD、监控和日志分析', category: 'DevOps', tags: ['ci-cd', 'monitoring', 'automation'], author: 'DevOps Team', version: '1.5.0', installs: 11200, rating: 4.7, createdAt: '2024-01-20', updatedAt: '2024-03-15' },
  { id: '4', name: 'frontend-agent', description: '前端开发助手，支持 React、Vue、Angular 等框架', category: 'Frontend', tags: ['react', 'vue', 'ui', 'components'], author: 'Frontend Guild', version: '3.0.0', installs: 18900, rating: 4.9, createdAt: '2023-12-01', updatedAt: '2024-03-22' },
  { id: '5', name: 'backend-agent', description: '后端服务开发助手，专注 API 设计和微服务架构', category: 'Backend', tags: ['api', 'microservices', 'nodejs', 'python'], author: 'Backend Masters', version: '2.5.0', installs: 9800, rating: 4.6, createdAt: '2024-01-05', updatedAt: '2024-03-19' },
]

const mockStats: Stats = {
  total: 172,
  categories: 5,
  developers: 24,
  recent: 15,
  popularTags: [
    { name: 'automation', count: 45 },
    { name: 'ai', count: 38 },
    { name: 'productivity', count: 32 },
    { name: 'code-review', count: 28 },
    { name: 'devops', count: 25 },
  ],
  categoryStats: mockCategories.map(c => ({ category: c.name, count: 0 })),
}

interface SkillsResponse {
  skills: BackendSkill[]
  total: number
}

export async function fetchSkills(params?: {
  category?: string
  search?: string
  sort?: string
  order?: string
  page?: number
  limit?: number
}): Promise<{ skills: FlatSkill[]; total: number }> {
  try {
    const response = await apiClient.get<SkillsResponse>('/api/v1/skills', { params })
    return {
      skills: response.skills.map(transformSkill),
      total: response.total,
    }
  } catch {
    // Return mock data when API is not available
    let filtered = [...mockSkills]
    
    if (params?.category) {
      filtered = filtered.filter(s => s.category.toLowerCase().includes(params.category!.toLowerCase()))
    }
    
    if (params?.search) {
      const search = params.search.toLowerCase()
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(search) ||
        s.description.toLowerCase().includes(search)
      )
    }
    
    if (params?.sort) {
      filtered.sort((a, b) => {
        const aVal = a[params.sort as keyof FlatSkill]
        const bVal = b[params.sort as keyof FlatSkill]
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return params.order === 'asc' ? aVal - bVal : bVal - aVal
        }
        return 0
      })
    }
    
    // Pagination
    const page = params?.page || 1
    const limit = params?.limit || 12
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      skills: filtered.slice(start, end),
      total: filtered.length,
    }
  }
}

export async function fetchSkillById(id: string): Promise<FlatSkill | null> {
  try {
    const response = await apiClient.get<BackendSkill>(`/api/v1/skills/${id}`)
    return transformSkill(response)
  } catch {
    return mockSkills.find(s => s.id === id) || null
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const data = await apiClient.get<Category[]>('/api/v1/categories')
    return data.map(cat => ({
      ...cat,
      count: (cat as any)._count?.skills || 0,
    }))
  } catch {
    return mockCategories
  }
}

export async function fetchStats(): Promise<Stats> {
  try {
    const data = await apiClient.get<Stats>('/api/v1/stats')
    return data
  } catch {
    return mockStats
  }
}

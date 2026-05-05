import { apiClient } from './client'
import type { Skill, Category, Stats } from '@/types'

// Mock data for development when API is not available
const mockCategories: Category[] = [
  { id: 'ai-ml', name: 'AI/ML', icon: '🤖', count: 13, description: '人工智能与机器学习', color: 'from-blue-500 to-cyan-500' },
  { id: 'devops', name: 'DevOps', icon: '🚀', count: 13, description: '开发运维与自动化', color: 'from-green-500 to-emerald-500' },
  { id: 'frontend', name: 'Frontend', icon: '🎨', count: 12, description: '前端开发框架', color: 'from-purple-500 to-pink-500' },
  { id: 'backend', name: 'Backend', icon: '⚙️', count: 12, description: '后端开发服务', color: 'from-orange-500 to-amber-500' },
  { id: 'productivity', name: 'Productivity', icon: '⚡', count: 12, description: '效率工具与工作流', color: 'from-yellow-500 to-orange-500' },
  { id: 'ai-optimization', name: 'AI Optimization', icon: '⚡', count: 10, description: 'AI 性能优化', color: 'from-green-500 to-teal-500' },
  { id: 'architecture', name: 'Architecture', icon: '🏗️', count: 7, description: '架构设计模式', color: 'from-indigo-500 to-purple-500' },
  { id: 'project-manager', name: 'Project Manager', icon: '📊', count: 4, description: '项目管理工具', color: 'from-teal-500 to-cyan-500' },
  { id: 'ui-ux', name: 'UI/UX', icon: '✨', count: 1, description: '用户界面设计', color: 'from-pink-500 to-rose-500' },
]

const mockSkills: Skill[] = [
  { id: '1', name: 'code-review-assistant', description: '智能代码审查助手，自动检测代码质量问题、安全漏洞和最佳实践违规', category: 'productivity', tags: ['code-review', 'quality', 'security'], author: 'CodeBuddy', version: '1.0.0', installs: 15420, rating: 4.9, createdAt: '2024-01-15', updatedAt: '2024-03-20' },
  { id: '2', name: 'ai-ml-agent', description: '机器学习工作流自动化，支持模型训练、评估和部署全流程', category: 'ai-ml', tags: ['machine-learning', 'automation', 'mlops'], author: 'AI Labs', version: '2.1.0', installs: 12350, rating: 4.8, createdAt: '2024-02-10', updatedAt: '2024-03-18' },
  { id: '3', name: 'devops-agent', description: 'DevOps 自动化引擎，集成 CI/CD、监控和日志分析', category: 'devops', tags: ['ci-cd', 'monitoring', 'automation'], author: 'DevOps Team', version: '1.5.0', installs: 11200, rating: 4.7, createdAt: '2024-01-20', updatedAt: '2024-03-15' },
  { id: '4', name: 'frontend-agent', description: '前端开发助手，支持 React、Vue、Angular 等框架', category: 'frontend', tags: ['react', 'vue', 'ui', 'components'], author: 'Frontend Guild', version: '3.0.0', installs: 18900, rating: 4.9, createdAt: '2023-12-01', updatedAt: '2024-03-22' },
  { id: '5', name: 'backend-agent', description: '后端服务开发助手，专注 API 设计和微服务架构', category: 'backend', tags: ['api', 'microservices', 'nodejs', 'python'], author: 'Backend Masters', version: '2.5.0', installs: 9800, rating: 4.6, createdAt: '2024-01-05', updatedAt: '2024-03-19' },
  { id: '6', name: 'git-assistant', description: 'Git 智能助手，自动生成提交信息、解决冲突和代码审查', category: 'productivity', tags: ['git', 'version-control', 'automation'], author: 'Git Wizards', version: '1.2.0', installs: 8500, rating: 4.5, createdAt: '2024-02-01', updatedAt: '2024-03-10' },
  { id: '7', name: 'test-generator', description: '自动化测试生成工具，支持单元测试、集成测试和 E2E 测试', category: 'productivity', tags: ['testing', 'automation', 'quality'], author: 'QA Engineers', version: '2.0.0', installs: 7600, rating: 4.4, createdAt: '2024-01-25', updatedAt: '2024-03-12' },
  { id: '8', name: 'docker-helper', description: 'Docker 容器化管理助手，简化镜像构建和部署流程', category: 'devops', tags: ['docker', 'containers', 'devops'], author: 'Container Team', version: '1.8.0', installs: 6900, rating: 4.3, createdAt: '2024-02-05', updatedAt: '2024-03-08' },
  { id: '9', name: 'security-scanner', description: '代码安全扫描工具，检测 SQL 注入、XSS 等常见漏洞', category: 'productivity', tags: ['security', 'scanning', 'vulnerability'], author: 'Security Labs', version: '1.1.0', installs: 5400, rating: 4.2, createdAt: '2024-02-15', updatedAt: '2024-03-05' },
  { id: '10', name: 'database-optimizer', description: '数据库性能优化助手，分析查询并提供优化建议', category: 'backend', tags: ['database', 'performance', 'optimization'], author: 'Data Team', version: '1.3.0', installs: 4800, rating: 4.1, createdAt: '2024-02-20', updatedAt: '2024-03-01' },
]

const mockStats: Stats = {
  total: 85,
  categories: 9,
  developers: 24,
  recent: 12,
  popularTags: [
    { name: 'automation', count: 45 },
    { name: 'ai', count: 38 },
    { name: 'productivity', count: 32 },
    { name: 'code-review', count: 28 },
    { name: 'devops', count: 25 },
  ],
  categoryStats: mockCategories.map(c => ({ category: c.name, count: c.count })),
}

interface SkillsResponse {
  skills: Skill[]
  total: number
}

export async function fetchSkills(params?: {
  category?: string
  search?: string
  sort?: string
  order?: string
  page?: number
  limit?: number
}): Promise<{ skills: Skill[]; total: number }> {
  try {
    const response = await apiClient.get<SkillsResponse>('/api/v1/skills', { params })
    return response.data
  } catch {
    // Return mock data when API is not available
    let filtered = [...mockSkills]
    
    if (params?.category) {
      filtered = filtered.filter(s => s.category === params.category)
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
        const aVal = a[params.sort as keyof Skill]
        const bVal = b[params.sort as keyof Skill]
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

export async function fetchSkillById(id: string): Promise<Skill | null> {
  try {
    const response = await apiClient.get<Skill>(`/api/v1/skills/${id}`)
    return response.data
  } catch {
    return mockSkills.find(s => s.id === id) || null
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const response = await apiClient.get<Category[]>('/api/v1/categories')
    return response.data
  } catch {
    return mockCategories
  }
}

export async function fetchStats(): Promise<Stats> {
  try {
    const response = await apiClient.get<Stats>('/api/v1/stats')
    return response.data
  } catch {
    return mockStats
  }
}

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并 className - Design System v1.0 工具函数
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 格式化数字 (K/M)
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

/**
 * 格式化日期 (相对时间)
 */
export function formatDate(date: string): string {
  const d = new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days} 天前`
  if (days < 30) return `${Math.floor(days / 7)} 周前`
  if (days < 365) return `${Math.floor(days / 30)} 月前`
  return `${Math.floor(days / 365)} 年前`
}

/**
 * 截断字符串
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

/**
 * 获取分类图标 - 使用 Lucide React 图标
 * 返回图标名称，组件侧渲染
 */
export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'AI/ML': 'Brain',
    'DevOps': 'Container',
    'Frontend': 'Palette',
    'Backend': 'Server',
    'Productivity': 'Zap',
    'Architecture': 'Blocks',
    'Project Manager': 'BarChart3',
    'UI/UX': 'Layers',
    'Code Review': 'GitPullRequest',
    'Testing': 'TestTube',
    'Database': 'Database',
    'API': 'Cloud',
    'Security': 'Shield',
    'Monitoring': 'Activity',
    'CI/CD': 'GitBranch',
    'Documentation': 'FileText',
    'Data Analysis': 'PieChart',
  }
  return icons[category] || 'Box'
}

/**
 * 获取分类图标组件名称 - 用于 SkillCard
 * 返回 Lucide 图标名称
 */
export function getSkillIcon(skillName: string, category: string): string {
  // 基于 Skill 名称的智能图标映射
  const skillIcons: Record<string, string> = {
    'code-review': 'GitPullRequestDraft',
    'ai-ml': 'BrainCircuit',
    'devops': 'Container',
    'frontend': 'Palette',
    'backend': 'ServerCog',
    'agent': 'Bot',
    'assistant': 'MessageSquare',
    'generator': 'Wand2',
    'optimizer': 'Gauge',
    'analyzer': 'LineChart',
    'builder': 'Hammer',
    'deploy': 'Rocket',
    'test': 'TestTube2',
    'lint': 'ShieldCheck',
    'security': 'Lock',
    'database': 'DatabaseZap',
    'api': 'Webhook',
    'cli': 'Terminal',
  }

  const lowerName = skillName.toLowerCase()
  for (const [key, icon] of Object.entries(skillIcons)) {
    if (lowerName.includes(key)) {
      return icon
    }
  }

  return getCategoryIcon(category)
}

/**
 * 获取分类渐变色 (Tailwind 类)
 */
export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'ai-ml': 'from-blue-500 to-cyan-500',
    'devops': 'from-green-500 to-emerald-500',
    'frontend': 'from-purple-500 to-pink-500',
    'backend': 'from-orange-500 to-amber-500',
    'productivity': 'from-yellow-500 to-orange-500',
    'architecture': 'from-indigo-500 to-purple-500',
    'project-manager': 'from-teal-500 to-cyan-500',
    'ui-ux': 'from-pink-500 to-rose-500',
    'ai-optimization': 'from-green-500 to-teal-500',
  }
  return colors[category] || 'from-gray-500 to-gray-600'
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * 生成渐变色 CSS 变量
 */
export function getCategoryGradient(category: string): string {
  const gradients: Record<string, string> = {
    'ai-ml': 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    'devops': 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)',
    'frontend': 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    'backend': 'linear-gradient(135deg, #f97316 0%, #eab308 100%)',
    'productivity': 'linear-gradient(135deg, #eab308 0%, #f97316 100%)',
    'architecture': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  }
  return gradients[category] || 'linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)'
}

/**
 * 复制文本到剪贴板
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * 睡眠函数 (用于动画延迟)
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 生成唯一 ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

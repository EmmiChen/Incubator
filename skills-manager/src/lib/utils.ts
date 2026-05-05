import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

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

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'ai-ml': '🤖',
    'devops': '🚀',
    'frontend': '🎨',
    'backend': '⚙️',
    'productivity': '⚡',
    'architecture': '🏗️',
    'project-manager': '📊',
    'ui-ux': '✨',
    'ai-optimization': '⚡',
  }
  return icons[category] || '📦'
}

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

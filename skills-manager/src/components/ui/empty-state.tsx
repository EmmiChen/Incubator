import { Link } from 'react-router-dom'
import { Button } from './button'
import { Search, FileX, Package, FolderOpen, Users, Inbox } from 'lucide-react'
import { cn } from '@/lib/utils'

type EmptyStateVariant = 'search' | 'skills' | 'favorites' | 'category' | 'team' | 'general'

interface EmptyStateProps {
  variant?: EmptyStateVariant
  title?: string
  description?: string
  action?: {
    label: string
    onClick?: () => void
    href?: string
  }
  className?: string
}

const defaultContent: Record<EmptyStateVariant, { title: string; description: string; icon: typeof Search }> = {
  search: {
    title: '未找到结果',
    description: '尝试使用不同的关键词搜索，或者浏览全部 Skills',
    icon: Search,
  },
  skills: {
    title: '暂无 Skills',
    description: '这里还没有任何 Skills，敬请期待',
    icon: Package,
  },
  favorites: {
    title: '收藏为空',
    description: '浏览 Skills 并收藏你感兴趣的内容',
    icon: Inbox,
  },
  category: {
    title: '该分类暂无内容',
    description: '这个分类下还没有 Skills',
    icon: FolderOpen,
  },
  team: {
    title: '团队空间为空',
    description: '创建或加入团队开始协作',
    icon: Users,
  },
  general: {
    title: '暂无内容',
    description: '这里还没有任何内容',
    icon: FileX,
  },
}

export function EmptyState({
  variant = 'general',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const content = defaultContent[variant]
  const Icon = content.icon

  return (
    <div className={cn(
      'flex flex-col items-center justify-center py-16 px-4 text-center',
      className
    )}>
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-muted-foreground" />
      </div>
      
      <h3 className="text-lg font-semibold mb-2">
        {title || content.title}
      </h3>
      
      <p className="text-muted-foreground max-w-md mb-6">
        {description || content.description}
      </p>
      
      {action && (
        action.href ? (
          <Link to={action.href}>
            <Button>{action.label}</Button>
          </Link>
        ) : (
          <Button onClick={action.onClick}>{action.label}</Button>
        )
      )}
      
      {!action && variant === 'search' && (
        <Link to="/skills">
          <Button variant="outline">浏览全部 Skills</Button>
        </Link>
      )}
    </div>
  )
}

// Specialized empty states for different contexts
export function NoSearchResults({ query }: { query: string }) {
  return (
    <EmptyState
      variant="search"
      title={`未找到"${query}"相关结果`}
      description="请尝试使用更通用的关键词，或检查拼写是否正确"
      action={{
        label: '清除搜索',
        href: '/skills',
      }}
    />
  )
}

export function NoFavorites() {
  return (
    <EmptyState
      variant="favorites"
      title="还没有收藏"
      description="收藏喜欢的 Skills，方便下次快速找到"
      action={{
        label: '探索 Skills',
        href: '/skills',
      }}
    />
  )
}

export function NoCategorySkills({ category }: { category: string }) {
  return (
    <EmptyState
      variant="category"
      title={`${category} 分类暂无内容`}
      description="这个分类下还没有 Skills，欢迎贡献第一个"
      action={{
        label: '返回全部',
        href: '/skills',
      }}
    />
  )
}

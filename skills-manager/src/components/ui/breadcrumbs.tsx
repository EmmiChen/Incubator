import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[]
  separator?: React.ReactNode
  className?: string
}

export function Breadcrumbs({ 
  items, 
  separator = <ChevronRight className="w-4 h-4 text-muted-foreground" />,
  className 
}: BreadcrumbsProps) {
  const location = useLocation()
  
  // Auto-generate breadcrumbs from route if no items provided
  const breadcrumbs = items || generateBreadcrumbs(location.pathname)

  if (breadcrumbs.length === 0) return null

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={cn('flex items-center gap-2 text-sm', className)}
    >
      <ol className="flex items-center gap-2">
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1
          
          return (
            <li key={index} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-muted-foreground">{separator}</span>
              )}
              {isLast || !item.href ? (
                <span 
                  className={cn(
                    'font-medium',
                    isLast ? 'text-foreground' : 'text-muted-foreground'
                  )}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

// Auto-generate breadcrumbs from path
function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const paths = pathname.split('/').filter(Boolean)
  const breadcrumbs: BreadcrumbItem[] = []

  // Always add home
  breadcrumbs.push({ label: '首页', href: '/' })

  let currentPath = ''
  for (let i = 0; i < paths.length; i++) {
    const segment = paths[i]
    currentPath += `/${segment}`

    // Skip if it's an ID (UUID or numeric ID)
    if (isIdSegment(segment)) {
      breadcrumbs.push({ label: '详情' })
      break
    }

    // Convert path segment to readable label
    const label = pathToLabel(segment)
    
    // Check if this is the last segment
    const isLast = i === paths.length - 1
    
    if (isLast) {
      breadcrumbs.push({ label })
    } else {
      breadcrumbs.push({ label, href: currentPath })
    }
  }

  return breadcrumbs
}

// Check if a segment looks like an ID
function isIdSegment(segment: string): boolean {
  // UUID pattern
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(segment)) {
    return true
  }
  // Numeric ID
  if (/^\d+$/.test(segment)) {
    return true
  }
  // Short hash-like strings
  if (/^[a-z0-9]{24,}$/i.test(segment)) {
    return true
  }
  return false
}

// Convert path segment to human-readable label
function pathToLabel(segment: string): string {
  const labels: Record<string, string> = {
    skills: '浏览 Skills',
    categories: '分类',
    favorites: '我的收藏',
    profile: '个人中心',
    login: '登录',
    register: '注册',
    about: '关于',
    docs: '文档',
  }

  // Check exact match
  if (labels[segment]) {
    return labels[segment]
  }

  // Convert kebab-case to Title Case
  return segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

// Specialized breadcrumbs for skill detail
export function SkillBreadcrumbs({ skillName }: { skillName: string }) {
  return (
    <Breadcrumbs
      items={[
        { label: '首页', href: '/' },
        { label: '浏览 Skills', href: '/skills' },
        { label: skillName },
      ]}
    />
  )
}

// Specialized breadcrumbs for category
export function CategoryBreadcrumbs({ categoryName }: { categoryName: string }) {
  return (
    <Breadcrumbs
      items={[
        { label: '首页', href: '/' },
        { label: '分类', href: '/categories' },
        { label: categoryName },
      ]}
    />
  )
}

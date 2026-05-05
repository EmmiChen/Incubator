import { Link } from 'react-router-dom'
import { Star, Download, Clock, Tag, ChevronRight, Zap, ExternalLink } from 'lucide-react'
import { cn, formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import type { Skill } from '@/types'

/**
 * SkillCard 组件 - Design System v2.0
 * 
 * 特性:
 * - 分类渐变色标识
 * - 悬停动画效果
 * - 收藏功能支持
 * - 玻璃态效果
 */
interface SkillCardProps {
  skill: Skill
  onFavorite?: (skillId: string) => void
  isFavorited?: boolean
  className?: string
  variant?: 'default' | 'compact' | 'featured'
}

export function SkillCard({ skill, onFavorite, isFavorited, className, variant = 'default' }: SkillCardProps) {
  const gradientClass = getCategoryColor(skill.category)
  const icon = getCategoryIcon(skill.category)

  if (variant === 'compact') {
    return (
      <article 
        className={cn(
          'group flex items-center gap-4 p-4 rounded-xl bg-card border',
          'transition-all duration-300',
          'hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5',
          className
        )}
      >
        {/* Icon */}
        <div 
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0',
            'bg-gradient-to-br',
            gradientClass,
            'shadow-md'
          )}
        >
          {icon}
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base group-hover:text-primary transition-colors truncate">
            {skill.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{skill.author}</p>
        </div>
        
        {/* Stats */}
        <div className="hidden sm:flex items-center gap-4 text-sm text-muted-foreground shrink-0">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            {skill.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-4 h-4" />
            {formatNumber(skill.installs)}
          </span>
        </div>
        
        {/* Favorite */}
        {onFavorite && (
          <button
            onClick={(e) => {
              e.preventDefault()
              onFavorite(skill.id)
            }}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              'hover:bg-accent/50',
              isFavorited 
                ? 'text-yellow-500' 
                : 'text-muted-foreground hover:text-primary'
            )}
          >
            <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
          </button>
        )}
        
        {/* Arrow */}
        <Link
          to={`/skills/${skill.id}`}
          className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      </article>
    )
  }

  return (
    <article 
      className={cn(
        'group relative bg-card rounded-2xl border overflow-hidden',
        'transition-all duration-300',
        'hover:shadow-xl hover:-translate-y-1',
        'hover:border-primary/30',
        className
      )}
    >
      {/* Gradient Header - 分类颜色标识 */}
      <div className={cn('h-1.5 bg-gradient-to-r', gradientClass)} />
      
      <div className="p-5 md:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 md:gap-4">
            {/* Icon Badge */}
            <div 
              className={cn(
                'w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-2xl md:text-3xl',
                'shadow-lg transition-transform duration-200',
                'bg-gradient-to-br',
                gradientClass,
                'group-hover:scale-110'
              )}
            >
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-lg md:text-xl group-hover:text-primary transition-colors truncate">
                {skill.name}
              </h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <span className="truncate">{skill.author}</span>
              </p>
            </div>
          </div>
          
          {/* Favorite Button */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(skill.id)
              }}
              aria-label={isFavorited ? '取消收藏' : '收藏'}
              className={cn(
                'p-2 rounded-xl transition-all duration-200',
                'hover:scale-110 hover:bg-accent/50',
                isFavorited 
                  ? 'text-yellow-500 hover:text-yellow-600' 
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
            </button>
          )}
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-muted-foreground line-clamp-2 md:line-clamp-3 mb-4 min-h-[2.5rem]">
          {skill.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skill.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag} 
              className={cn(
                'inline-flex items-center gap-1 px-2.5 py-1',
                'text-xs font-medium rounded-lg',
                'bg-muted/80 text-muted-foreground',
                'group-hover:bg-primary/10 group-hover:text-primary transition-colors'
              )}
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
          {skill.tags.length > 3 && (
            <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg border border-border text-muted-foreground">
              +{skill.tags.length - 3}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4 pb-4 border-b border-border/50">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium text-foreground">{skill.rating.toFixed(1)}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              <span className="font-medium text-foreground">{formatNumber(skill.installs)}</span>
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDate(skill.updatedAt)}
          </span>
        </div>

        {/* Version & Link */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg bg-muted/80 text-muted-foreground">
            v{skill.version}
          </span>
          <Link
            to={`/skills/${skill.id}`}
            className={cn(
              'flex items-center gap-1.5 text-sm font-medium text-primary',
              'hover:gap-2.5 transition-all duration-200',
              'group/link'
            )}
            aria-label={`查看 ${skill.name} 详情`}
          >
            查看详情
            <ChevronRight className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
      
      {/* Hover Effect - 渐变边框 */}
      <div className={cn(
        'absolute inset-0 rounded-2xl pointer-events-none',
        'bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5',
        'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
      )} />
    </article>
  )
}

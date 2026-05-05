import { Link } from 'react-router-dom'
import { Star, Download, Clock, Tag, ChevronRight, User } from 'lucide-react'
import { cn, formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import type { Skill } from '@/types'
import { Badge } from '@/components/ui/badge'

interface SkillListItemProps {
  skill: Skill
  onFavorite?: (skillId: string) => void
  isFavorited?: boolean
  className?: string
}

export function SkillListItem({ skill, onFavorite, isFavorited, className }: SkillListItemProps) {
  const gradientClass = getCategoryColor(skill.category)
  const icon = getCategoryIcon(skill.category)

  return (
    <article
      className={cn(
        'group flex items-center gap-4 p-4 bg-card rounded-xl border',
        'transition-all duration-200',
        'hover:shadow-md hover:border-primary/30',
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          'w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0',
          'bg-gradient-to-br shadow-md',
          gradientClass
        )}
      >
        {icon}
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4 mb-1">
          <div>
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
              {skill.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {skill.description}
            </p>
          </div>
          
          {/* Favorite Button */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(skill.id)
              }}
              className={cn(
                'p-2 rounded-full transition-all duration-200 shrink-0',
                'hover:scale-110',
                isFavorited
                  ? 'text-yellow-500 hover:text-yellow-600'
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
            </button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {skill.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {skill.author}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            {skill.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-3 h-3" />
            {formatNumber(skill.installs)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(skill.updatedAt)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Badge variant="outline">v{skill.version}</Badge>
        <Link
          to={`/skills/${skill.id}`}
          className={cn(
            'flex items-center gap-1 px-3 py-2 rounded-lg',
            'text-sm font-medium text-primary',
            'bg-primary/10 hover:bg-primary/20',
            'transition-all duration-200'
          )}
        >
          查看
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  )
}

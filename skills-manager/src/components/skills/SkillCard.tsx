import { Link } from 'react-router-dom'
import { Star, Download, Clock, Tag, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn, formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import type { Skill } from '@/types'

interface SkillCardProps {
  skill: Skill
  onFavorite?: (skillId: string) => void
  isFavorited?: boolean
  className?: string
}

export function SkillCard({ skill, onFavorite, isFavorited, className }: SkillCardProps) {
  const gradientClass = getCategoryColor(skill.category)
  const icon = getCategoryIcon(skill.category)

  return (
    <Card className={cn('group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1', className)}>
      {/* Gradient Header */}
      <div className={cn('h-2 bg-gradient-to-r', gradientClass)} />
      
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={cn('w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl shadow-md', gradientClass)}>
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {skill.name}
              </h3>
              <p className="text-sm text-muted-foreground">{skill.author}</p>
            </div>
          </div>
          
          {/* Favorite Button */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(skill.id)
              }}
              className={cn(
                'p-2 rounded-full transition-all duration-200 hover:scale-110',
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
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-[40px]">
          {skill.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {skill.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </Badge>
          ))}
          {skill.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{skill.tags.length - 3}
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4 pb-4 border-b">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              {skill.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <Download className="w-4 h-4" />
              {formatNumber(skill.installs)}
            </span>
          </div>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {formatDate(skill.updatedAt)}
          </span>
        </div>

        {/* Version & Link */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            v{skill.version}
          </Badge>
          <Link
            to={`/skills/${skill.id}`}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
          >
            查看详情
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

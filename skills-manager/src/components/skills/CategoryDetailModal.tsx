import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getCategoryIcon, getCategoryColor, formatNumber } from '@/lib/utils'
import { Star, Download, TrendingUp, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Category, Skill } from '@/types'

interface CategoryDetailModalProps {
  category: Category
  skills: Skill[]
  isOpen: boolean
  onClose: () => void
}

export function CategoryDetailModal({ category, skills, isOpen, onClose }: CategoryDetailModalProps) {
  if (!isOpen) return null

  const gradientClass = getCategoryColor(category.id)
  const icon = getCategoryIcon(category.id)

  // Calculate stats
  const totalInstalls = skills.reduce((sum, s) => sum + s.installs, 0)
  const avgRating = skills.length > 0 
    ? (skills.reduce((sum, s) => sum + s.rating, 0) / skills.length).toFixed(1)
    : '0.0'

  // Top skills by installs
  const topSkills = [...skills].sort((a, b) => b.installs - a.installs).slice(0, 5)

  // Popular tags
  const allTags = skills.flatMap(s => s.tags)
  const tagCounts = allTags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const popularTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-hidden bg-background rounded-2xl shadow-2xl animate-fade-in">
        {/* Header */}
        <div className={cn('h-24 bg-gradient-to-r', gradientClass)}>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-96px)]">
          {/* Category Info */}
          <div className="flex items-center gap-4 mb-6 -mt-12">
            <div className={cn(
              'w-20 h-20 rounded-2xl bg-gradient-to-br flex items-center justify-center text-4xl shadow-xl',
              gradientClass
            )}>
              {icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{category.name}</h2>
              <p className="text-muted-foreground">{category.description}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{skills.length}</div>
                <div className="text-sm text-muted-foreground">Skills</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{formatNumber(totalInstalls)}</div>
                <div className="text-sm text-muted-foreground">总安装</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-500">{avgRating}</div>
                <div className="text-sm text-muted-foreground">平均评分</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{popularTags.length}</div>
                <div className="text-sm text-muted-foreground">热门标签</div>
              </CardContent>
            </Card>
          </div>

          {/* Popular Tags */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">热门标签</h3>
            <div className="flex flex-wrap gap-2">
              {popularTags.map(([tag, count]) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <span className="text-xs opacity-60">({count})</span>
                </Badge>
              ))}
            </div>
          </div>

          {/* Top Skills */}
          <div>
            <h3 className="text-lg font-semibold mb-3">热门 Skills</h3>
            <div className="space-y-3">
              {topSkills.map((skill, index) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-amber-600 text-white' :
                    'bg-muted'
                  )}>
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{skill.name}</div>
                    <div className="text-sm text-muted-foreground truncate">{skill.description}</div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {skill.rating.toFixed(1)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {formatNumber(skill.installs)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

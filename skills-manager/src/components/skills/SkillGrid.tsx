import { SkillCard } from './SkillCard'
import { SkillListItem } from './SkillListItem'
import type { FlatSkill } from '@/types'

interface SkillGridProps {
  skills: FlatSkill[]
  isLoading?: boolean
  onFavorite?: (skillId: string) => void
  favorites?: string[]
  view?: 'grid' | 'list'
}

export function SkillGrid({ skills, isLoading, onFavorite, favorites = [], view = 'grid' }: SkillGridProps) {
  if (isLoading) {
    if (view === 'list') {
      return (
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      )
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-80 bg-muted animate-pulse rounded-lg" />
        ))}
      </div>
    )
  }

  if (skills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-24 h-24 mb-4 bg-muted rounded-full flex items-center justify-center">
          <span className="text-4xl">🔍</span>
        </div>
        <h3 className="text-lg font-semibold mb-2">没有找到匹配的 Skills</h3>
        <p className="text-muted-foreground">尝试调整筛选条件或搜索关键词</p>
      </div>
    )
  }

  if (view === 'list') {
    return (
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div
            key={skill.id}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <SkillListItem
              skill={skill}
              onFavorite={onFavorite}
              isFavorited={favorites.includes(skill.id)}
            />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skill, index) => (
        <div
          key={skill.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <SkillCard
            skill={skill}
            onFavorite={onFavorite}
            isFavorited={favorites.includes(skill.id)}
          />
        </div>
      ))}
    </div>
  )
}

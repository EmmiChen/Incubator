import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCategoryIcon, getCategoryColor, formatNumber, cn } from '@/lib/utils'
import type { Category, Skill } from '@/types'

interface CategoryStatsChartProps {
  categories: Category[]
  skillsByCategory: Record<string, Skill[]>
}

export function CategoryStatsChart({ categories, skillsByCategory }: CategoryStatsChartProps) {
  // Sort categories by skill count
  const sortedCategories = [...categories].sort((a, b) => b.count - a.count)
  const maxCount = Math.max(...categories.map(c => c.count))
  
  // Calculate total
  const totalSkills = categories.reduce((sum, c) => sum + c.count, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 20V10M12 20V4M6 20v-6" />
          </svg>
          分类分布统计
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Horizontal Bar Chart */}
        <div className="space-y-4">
          {sortedCategories.map((category) => {
            const gradientClass = getCategoryColor(category.id)
            const percentage = (category.count / totalSkills * 100).toFixed(1)
            
            return (
              <div key={category.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryIcon(category.id)}</span>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">
                      {category.count} Skills
                    </span>
                    <span className="font-semibold text-primary w-12 text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full bg-gradient-to-r transition-all duration-500',
                      gradientClass
                    )}
                    style={{ width: `${(category.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t">
          <div className="grid grid-cols-3 gap-4">
            {sortedCategories.slice(0, 3).map((category) => {
              const gradientClass = getCategoryColor(category.id)
              return (
                <div key={category.id} className="flex items-center gap-2">
                  <div className={cn('w-3 h-3 rounded-full bg-gradient-to-r', gradientClass)} />
                  <span className="text-sm truncate">
                    {getCategoryIcon(category.id)} {category.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

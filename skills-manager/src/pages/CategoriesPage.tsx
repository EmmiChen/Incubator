import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchSkills } from '@/api/skills'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CategoryDetailModal } from '@/components/skills/CategoryDetailModal'
import { CategoryStatsChart } from '@/components/skills/CategoryStatsChart'
import { getCategoryIcon, getCategoryColor, formatNumber, cn } from '@/lib/utils'
import { TrendingUp, ArrowRight } from 'lucide-react'
import type { Category, Skill } from '@/types'

// Sub-categories mapping
const subCategories: Record<string, { name: string; icon: string }[]> = {
  'ai-ml': [
    { name: 'Code Review', icon: '🔍' },
    { name: 'Test Generator', icon: '🧪' },
    { name: 'Documentation', icon: '📝' },
    { name: 'Data Analysis', icon: '📊' },
  ],
  'devops': [
    { name: 'CI/CD', icon: '🔄' },
    { name: 'Monitoring', icon: '📈' },
    { name: 'Security', icon: '🔒' },
    { name: 'Infrastructure', icon: '🏗️' },
  ],
  'frontend': [
    { name: 'UI Components', icon: '🎨' },
    { name: 'State Management', icon: '🔄' },
    { name: 'Build Tools', icon: '⚙️' },
    { name: 'Testing', icon: '🧪' },
  ],
  'backend': [
    { name: 'API Design', icon: '🔗' },
    { name: 'Database', icon: '🗄️' },
    { name: 'Microservices', icon: '🔱' },
    { name: 'Performance', icon: '⚡' },
  ],
  'productivity': [
    { name: 'Git Helper', icon: '📚' },
    { name: 'Project Manager', icon: '📋' },
    { name: 'Team Collab', icon: '👥' },
    { name: 'Automation', icon: '🤖' },
  ],
}

export function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  const { data: categorySkills } = useQuery({
    queryKey: ['skills', 'byCategory'],
    queryFn: () => fetchSkills({ limit: 100 }),
  })

  // Group skills by category
  const skillsByCategory = categorySkills?.skills?.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  // Calculate total stats
  const totalSkills = categories.reduce((sum, c) => sum + c.count, 0)
  const avgSkillsPerCategory = Math.round(totalSkills / categories.length)

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">分类浏览</h1>
          <p className="text-xl text-muted-foreground">
            按功能域探索 AI Skills，找到最适合你的工具
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">{categories.length}</div>
              <div className="text-sm text-muted-foreground">总分类数</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-purple-500 mb-2">{totalSkills}</div>
              <div className="text-sm text-muted-foreground">Skills 总数</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-green-500 mb-2">{avgSkillsPerCategory}</div>
              <div className="text-sm text-muted-foreground">平均每分类</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border-orange-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2 flex items-center justify-center gap-2">
                <TrendingUp className="w-6 h-6" />
                12
              </div>
              <div className="text-sm text-muted-foreground">本周新增</div>
            </CardContent>
          </Card>
        </div>

        {/* Category Distribution Chart */}
        <div className="mb-12">
          <CategoryStatsChart categories={categories} skillsByCategory={skillsByCategory || {}} />
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const gradientClass = getCategoryColor(category.id)
            const skills = skillsByCategory?.[category.id] || []
            const subs = subCategories[category.id] || []
            
            return (
              <Card 
                key={category.id} 
                className={`overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
                onClick={() => setSelectedCategory(category)}
              >
                {/* Gradient Header */}
                <div className={cn('h-2 bg-gradient-to-r', gradientClass)} />
                
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={cn(
                      'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl shadow-lg',
                      gradientClass
                    )}>
                      {getCategoryIcon(category.id)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  {/* Sub-categories */}
                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {subs.map((sub) => (
                        <Badge key={sub.name} variant="outline" className="text-xs gap-1">
                          <span>{sub.icon}</span>
                          <span>{sub.name}</span>
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <Badge variant="secondary" className="gap-1">
                      {category.count} 个 Skills
                    </Badge>
                    <div className="flex -space-x-2">
                      {skills.slice(0, 3).map((skill, i) => (
                        <div
                          key={skill.id}
                          className={cn(
                            'w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-xs border-2 border-background',
                            gradientClass
                          )}
                          style={{ zIndex: 3 - i }}
                          title={skill.name}
                        >
                          {skill.name.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {skills.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs border-2 border-background">
                          +{skills.length - 3}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  {skills.length > 0 && (
                    <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-primary">
                          {formatNumber(skills.reduce((sum, s) => sum + s.installs, 0))}
                        </div>
                        <div className="text-xs text-muted-foreground">总安装</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-yellow-500">
                          {(skills.reduce((sum, s) => sum + s.rating, 0) / skills.length).toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">平均评分</div>
                      </div>
                    </div>
                  )}

                  {/* View More */}
                  <Button 
                    variant="ghost" 
                    className="w-full mt-4 gap-2"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedCategory(category)
                    }}
                  >
                    查看详情
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Category Detail Modal */}
        {selectedCategory && (
          <CategoryDetailModal
            category={selectedCategory}
            skills={skillsByCategory?.[selectedCategory.id] || []}
            isOpen={!!selectedCategory}
            onClose={() => setSelectedCategory(null)}
          />
        )}
      </div>
    </div>
  )
}

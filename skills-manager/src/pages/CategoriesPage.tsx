import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchSkills } from '@/api/skills'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getCategoryIcon, getCategoryColor } from '@/lib/utils'

export function CategoriesPage() {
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
  }, {} as Record<string, typeof categorySkills.skills>)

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

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const gradientClass = getCategoryColor(category.id)
            const skills = skillsByCategory?.[category.id] || []
            
            return (
              <Link key={category.id} to={`/skills?category=${category.id}`}>
                <Card className={`h-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
                  {/* Gradient Header */}
                  <div className={cn('h-3 bg-gradient-to-r', gradientClass)} />
                  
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

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">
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

                    {/* Top Skills */}
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-xs text-muted-foreground mb-2">热门 Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {skills.slice(0, 4).map((skill) => (
                          <Badge key={skill.id} variant="outline" className="text-xs">
                            {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchSkills } from '@/api/skills'
import { Button } from '@/components/ui/button'
import { getCategoryIcon, getCategoryColor, formatNumber, cn } from '@/lib/utils'
import { TrendingUp, ArrowRight, Zap, Code, Users, Sparkles } from 'lucide-react'
import type { Category, Skill } from '@/types'

/**
 * 分类页面 - Design System v3.0
 * 
 * 布局:
 * 1. 页面标题
 * 2. 统计概览
 * 3. 分类网格
 */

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
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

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
  const avgSkillsPerCategory = Math.round(totalSkills / categories.length) || 0

  // Get selected category data
  const selectedCategoryData = selectedCategory 
    ? categories.find(c => c.id === selectedCategory)
    : null
  const selectedCategorySkills = selectedCategory 
    ? skillsByCategory?.[selectedCategory] || []
    : []

  return (
    <div className="min-h-screen">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            浏览分类
          </h1>
          <p className="text-muted-foreground text-lg">
            按功能域探索 AI Skills，找到最适合你的工具
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { 
              label: '总分类数', 
              value: categories.length, 
              icon: Code,
              gradient: 'from-primary to-purple-500'
            },
            { 
              label: 'Skills 总数', 
              value: totalSkills, 
              icon: Zap,
              gradient: 'from-purple-500 to-pink-500'
            },
            { 
              label: '平均每分类', 
              value: avgSkillsPerCategory, 
              icon: TrendingUp,
              gradient: 'from-emerald-500 to-teal-500'
            },
            { 
              label: '本周新增', 
              value: 12, 
              icon: Sparkles,
              gradient: 'from-orange-500 to-amber-500'
            },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className={cn(
                'text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50',
                'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
                'animate-fade-in-up'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn(
                'w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br flex items-center justify-center',
                stat.gradient
              )}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const gradientClass = getCategoryColor(category.id)
            const skills = skillsByCategory?.[category.id] || []
            const subs = subCategories[category.id] || []
            
            return (
              <div 
                key={category.id}
                className={cn(
                  'rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 overflow-hidden',
                  'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30',
                  'animate-fade-in-up'
                )}
                style={{ animationDelay: `${(index + 4) * 50}ms` }}
              >
                {/* 渐变条 */}
                <div className={cn('h-1 bg-gradient-to-r', gradientClass)} />
                
                <div className="p-6">
                  {/* 标题区 */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={cn(
                      'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl shadow-lg',
                      gradientClass
                    )}>
                      {getCategoryIcon(category.id)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
                    </div>
                  </div>

                  {/* Sub-categories */}
                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {subs.map((sub) => (
                        <span 
                          key={sub.name} 
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted/50 text-xs"
                        >
                          <span>{sub.icon}</span>
                          <span>{sub.name}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
                      {category.count} 个 Skills
                    </span>
                    <div className="flex -space-x-2">
                      {skills.slice(0, 3).map((skill, i) => (
                        <div
                          key={skill.id}
                          className={cn(
                            'w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-xs border-2 border-white dark:border-gray-900',
                            gradientClass
                          )}
                          style={{ zIndex: 3 - i }}
                          title={skill.name}
                        >
                          {skill.name.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {skills.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs border-2 border-white dark:border-gray-900">
                          +{skills.length - 3}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  {skills.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-4">
                      <div className="text-center p-3 rounded-xl bg-primary/5">
                        <div className="text-lg font-semibold text-primary">
                          {formatNumber(skills.reduce((sum, s) => sum + s.installs, 0))}
                        </div>
                        <div className="text-xs text-muted-foreground">总安装</div>
                      </div>
                      <div className="text-center p-3 rounded-xl bg-yellow-500/5">
                        <div className="text-lg font-semibold text-yellow-500">
                          {(skills.reduce((sum, s) => sum + s.rating, 0) / skills.length).toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">平均评分</div>
                      </div>
                    </div>
                  )}

                  {/* View More */}
                  <Link 
                    to={`/skills?category=${category.id}`}
                    className="block"
                  >
                    <Button 
                      variant="ghost" 
                      className="w-full mt-4 gap-2"
                    >
                      浏览此类
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Selected Category Modal */}
        {selectedCategoryData && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedCategory(null)}
          >
            <div 
              className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className={cn('h-1 bg-gradient-to-r', getCategoryColor(selectedCategoryData.id))} />
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl',
                    getCategoryColor(selectedCategoryData.id)
                  )}>
                    {getCategoryIcon(selectedCategoryData.id)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{selectedCategoryData.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedCategoryData.description}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              
              {/* Skills List */}
              <div className="p-6 overflow-y-auto max-h-[50vh]">
                {selectedCategorySkills.length > 0 ? (
                  <div className="grid gap-3">
                    {selectedCategorySkills.slice(0, 8).map((skill) => (
                      <Link
                        key={skill.id}
                        to={`/skills/${skill.id}`}
                        onClick={() => setSelectedCategory(null)}
                        className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className={cn(
                          'w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center text-lg',
                          getCategoryColor(skill.category)
                        )}>
                          {getCategoryIcon(skill.category)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{skill.name}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-1">{skill.description}</p>
                        </div>
                        <div className="text-right text-sm text-muted-foreground">
                          <div>{formatNumber(skill.installs)} 安装</div>
                          <div>⭐ {skill.rating.toFixed(1)}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    暂无 Skills
                  </div>
                )}
              </div>
              
              {/* Footer */}
              <div className="p-4 border-t border-border/50 bg-muted/20">
                <Link 
                  to={`/skills?category=${selectedCategoryData.id}`}
                  onClick={() => setSelectedCategory(null)}
                >
                  <Button className="w-full">
                    查看全部 {selectedCategorySkills.length} 个 Skills
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

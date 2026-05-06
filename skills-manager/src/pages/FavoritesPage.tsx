import { Link } from 'react-router-dom'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SkillCard } from '@/components/skills/SkillCard'
import { useAuthStore } from '@/stores/authStore'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills } from '@/api/skills'
import { cn } from '@/lib/utils'

/**
 * 收藏页 - Design System v3.0
 * 
 * 布局:
 * 1. Hero Section - 渐变背景 + 标题
 * 2. 收藏列表 - Skills 网格展示
 */
export function FavoritesPage() {
  const { user, isAuthenticated, addFavorite, removeFavorite } = useAuthStore()

  const { data, isLoading } = useQuery({
    queryKey: ['skills', 'all'],
    queryFn: () => fetchSkills({ limit: 100 }),
    enabled: isAuthenticated,
  })

  const handleFavorite = (skillId: string) => {
    if (user?.favorites.includes(skillId)) {
      removeFavorite(skillId)
    } else {
      addFavorite(skillId)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* 渐变背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
        
        {/* 装饰光斑 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="min-h-[80vh] flex items-center justify-center">
            <div className="text-center max-w-md animate-fade-in-up">
              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-xl border border-border/50 flex items-center justify-center">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              
              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold mb-4">登录后查看收藏</h1>
              <p className="text-muted-foreground mb-8">
                登录后你可以收藏喜欢的 Skills，方便随时查看
              </p>
              
              {/* CTA */}
              <Link to="/login">
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  去登录
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const favoriteSkills = data?.skills?.filter(s => user?.favorites.includes(s.id)) || []

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
      
      {/* 装饰光斑 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative py-8">
        {/* Header - Design System v3.0 */}
        <div className="mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border border-primary/20">
            <Sparkles className="w-4 h-4" />
            <span>我的收藏</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">收藏列表</h1>
          <p className="text-muted-foreground">
            你收藏了 <span className="text-primary font-semibold">{favoriteSkills.length}</span> 个 Skills
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i}
                className={cn(
                  'p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
                  'animate-fade-in-up'
                )}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="h-32 bg-muted animate-pulse rounded-xl mb-4" />
                <div className="h-4 bg-muted animate-pulse rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : favoriteSkills.length === 0 ? (
          <div 
            className={cn(
              'text-center py-16 px-4 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
              'animate-fade-in-up'
            )}
          >
            {/* Empty Icon */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 backdrop-blur-xl border border-border/50 flex items-center justify-center">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">暂无收藏</h2>
            <p className="text-muted-foreground mb-6">
              开始浏览并收藏你感兴趣的 Skills 吧
            </p>
            <Link to="/skills">
              <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
                浏览 Skills
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteSkills.map((skill, index) => (
              <div 
                key={skill.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <SkillCard 
                  skill={skill} 
                  onFavorite={() => handleFavorite(skill.id)}
                  isFavorited={user?.favorites.includes(skill.id) || false}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FavoritesPage

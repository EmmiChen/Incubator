import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SkillGrid } from '@/components/skills/SkillGrid'
import { NoFavorites } from '@/components/ui/empty-state'
import { SkeletonList } from '@/components/ui/skeleton'
import { useAuthStore } from '@/stores/authStore'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills } from '@/api/skills'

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
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">登录后查看收藏</h1>
          <p className="text-muted-foreground mb-6">
            登录后你可以收藏喜欢的 Skills，方便随时查看
          </p>
          <Link to="/login">
            <Button>去登录</Button>
          </Link>
        </div>
      </div>
    )
  }

  const favoriteSkills = data?.skills?.filter(s => user?.favorites.includes(s.id)) || []

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">我的收藏</h1>
          <p className="text-muted-foreground">
            你收藏了 {favoriteSkills.length} 个 Skills
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <SkeletonList count={6} />
        ) : favoriteSkills.length === 0 ? (
          <NoFavorites />
        ) : (
          <SkillGrid
            skills={favoriteSkills}
            isLoading={isLoading}
            onFavorite={handleFavorite}
            favorites={user?.favorites || []}
          />
        )}
      </div>
    </div>
  )
}

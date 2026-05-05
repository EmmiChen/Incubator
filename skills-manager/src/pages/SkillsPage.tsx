import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SkillFilter } from '@/components/skills/SkillFilter'
import { SkillGrid } from '@/components/skills/SkillGrid'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills, fetchCategories } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import type { SortOption } from '@/types'

export function SkillsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { addFavorite, removeFavorite } = useAuthStore()
  const { user } = useAuthStore()
  
  // Filter states
  const [category, setCategory] = useState<string | null>(
    searchParams.get('category') || null
  )
  const [tags, setTags] = useState<string[]>([])
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sort, setSort] = useState<SortOption>('installs')
  const [order, setOrder] = useState<'asc' | 'desc'>('desc')

  // Update URL when category changes
  useEffect(() => {
    if (category) {
      setSearchParams({ category })
    } else {
      setSearchParams({})
    }
  }, [category, setSearchParams])

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  // Fetch skills
  const { data, isLoading } = useQuery({
    queryKey: ['skills', { category, search, sort, order }],
    queryFn: () => fetchSkills({ category: category || undefined, search, sort, order }),
  })

  const handleFavorite = (skillId: string) => {
    if (!user) {
      // Redirect to login
      window.location.href = '/login'
      return
    }
    
    if (user.favorites.includes(skillId)) {
      removeFavorite(skillId)
    } else {
      addFavorite(skillId)
    }
  }

  const clearFilters = () => {
    setCategory(null)
    setTags([])
    setSearch('')
    setSort('installs')
    setOrder('desc')
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">浏览 Skills</h1>
          <p className="text-muted-foreground">
            探索来自各个领域的优质 Skills，提升你的工作效率
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <SkillFilter
            categories={categories}
            selectedCategory={category}
            selectedTags={tags}
            searchQuery={search}
            sortBy={sort}
            sortOrder={order}
            onCategoryChange={setCategory}
            onTagsChange={setTags}
            onSearchChange={setSearch}
            onSortChange={setSort}
            onOrderChange={setOrder}
            onClearFilters={clearFilters}
            totalResults={data?.total || 0}
          />
        </div>

        {/* Skills Grid */}
        <SkillGrid
          skills={data?.skills || []}
          isLoading={isLoading}
          onFavorite={handleFavorite}
          favorites={user?.favorites || []}
        />
      </div>
    </div>
  )
}

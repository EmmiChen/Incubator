import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter, Grid3X3, List, ChevronDown, X, SlidersHorizontal } from 'lucide-react'
import { SkillFilter } from '@/components/skills/SkillFilter'
import { SkillGrid } from '@/components/skills/SkillGrid'
import { ViewSwitcher } from '@/components/skills/ViewSwitcher'
import { Pagination } from '@/components/skills/Pagination'
import { SkeletonList } from '@/components/ui/skeleton'
import { EmptyState, NoSearchResults } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import { InputWithIcon } from '@/components/ui/input'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills, fetchCategories } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import { skillToasts } from '@/lib/toast'
import { useDebounce } from '@/hooks/useDebounce'
import type { SortOption } from '@/types'
import { cn } from '@/lib/utils'

// Skills 列表页 - Design System v2.0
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
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(12)
  const [showFilters, setShowFilters] = useState(false)

  // Debounce search input to avoid excessive API calls
  const debouncedSearch = useDebounce(search, 300)

  // Update URL when category changes
  useEffect(() => {
    if (category) {
      setSearchParams({ category })
    } else {
      setSearchParams({})
    }
  }, [category, setSearchParams])

  // Reset page when filters change (but not when search is being typed)
  useEffect(() => {
    setCurrentPage(1)
  }, [category, debouncedSearch, sort, order])

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  // Fetch skills with pagination - use debounced search
  const { data, isLoading } = useQuery({
    queryKey: ['skills', { category, search: debouncedSearch, sort, order, page: currentPage, limit: itemsPerPage }],
    queryFn: () => fetchSkills({ 
      category: category || undefined, 
      search: debouncedSearch, 
      sort, 
      order,
      page: currentPage,
      limit: itemsPerPage 
    }),
  })

  // Calculate pagination
  const totalPages = Math.ceil((data?.total || 0) / itemsPerPage)

  const handleFavorite = (skillId: string) => {
    if (!user) {
      skillToasts.favorite.requireLogin()
      return
    }
    
    const skill = data?.skills?.find(s => s.id === skillId)
    
    if (user.favorites.includes(skillId)) {
      removeFavorite(skillId)
      skillToasts.favorite.remove(skill?.name || 'Skill')
    } else {
      addFavorite(skillId)
      skillToasts.favorite.add(skill?.name || 'Skill')
    }
  }

  const clearFilters = () => {
    setCategory(null)
    setTags([])
    setSearch('')
    setSort('installs')
    setOrder('desc')
  }

  // Check if filters are active
  const hasActiveFilters = category || debouncedSearch || tags.length > 0

  // Determine if we should show empty state
  const showEmptyState = !isLoading && (data?.skills?.length === 0)
  const showNoResults = showEmptyState && (debouncedSearch || category)

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Page Header - Design System v2.0 */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">浏览 Skills</h1>
          <p className="text-muted-foreground text-lg">
            探索来自各个领域的优质 Skills，提升你的工作效率
          </p>
        </div>

        {/* 搜索与筛选栏 - Design System v2.0 */}
        <div className="mb-6 space-y-4">
          {/* 搜索与视图切换 */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1">
              <InputWithIcon
                type="text"
                placeholder="搜索 Skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={<Search className="w-5 h-5" />}
                iconPosition="left"
                className="h-12 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm"
              />
            </div>
            
            {/* 筛选切换按钮 */}
            <Button
              variant={showFilters ? 'default' : 'outline'}
              onClick={() => setShowFilters(!showFilters)}
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              className="sm:w-auto"
            >
              筛选
              {hasActiveFilters && (
                <span className="ml-2 w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  {(category ? 1 : 0) + (debouncedSearch ? 1 : 0) + tags.length}
                </span>
              )}
            </Button>
            
            {/* 视图切换 */}
            <ViewSwitcher view={view} onViewChange={setView} />
          </div>
          
          {/* 高级筛选面板 */}
          {showFilters && (
            <div className={cn(
              'p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50',
              'animate-fade-in'
            )}>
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
          )}
        </div>

        {/* 结果统计与筛选标签 - Design System v2.0 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border/50">
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              共 <span className="font-semibold text-foreground">{data?.total || 0}</span> 个 Skills
            </p>
            
            {/* 活跃筛选标签 */}
            {category && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                分类: {categories.find(c => c.id === category)?.name || category}
                <button 
                  onClick={() => setCategory(null)}
                  className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            
            {debouncedSearch && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm">
                搜索: {debouncedSearch}
                <button 
                  onClick={() => setSearch('')}
                  className="ml-1 hover:bg-accent/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            
            {hasActiveFilters && (
              <button 
                onClick={clearFilters}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                清除全部
              </button>
            )}
          </div>
          
          {/* 排序下拉 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">排序:</span>
            <div className="relative">
              <select
                value={`${sort}-${order}`}
                onChange={(e) => {
                  const [newSort, newOrder] = e.target.value.split('-') as [SortOption, 'asc' | 'desc']
                  setSort(newSort)
                  setOrder(newOrder)
                }}
                className="appearance-none h-10 pl-4 pr-10 rounded-lg border border-border bg-white/50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer"
              >
                <option value="installs-desc">最多安装</option>
                <option value="installs-asc">最少安装</option>
                <option value="rating-desc">最高评分</option>
                <option value="rating-asc">最低评分</option>
                <option value="name-asc">名称 A-Z</option>
                <option value="name-desc">名称 Z-A</option>
                <option value="created-desc">最新发布</option>
                <option value="created-asc">最旧发布</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          // Loading skeleton
          <SkeletonList count={itemsPerPage} />
        ) : showNoResults ? (
          // No search results
          <NoSearchResults query={debouncedSearch || category || ''} />
        ) : showEmptyState ? (
          // No skills at all
          <EmptyState
            variant="skills"
            title="暂无 Skills"
            description="这里还没有任何 Skills，敬请期待"
          />
        ) : (
          // Skills grid
          <SkillGrid
            skills={data?.skills || []}
            isLoading={isLoading}
            onFavorite={handleFavorite}
            favorites={user?.favorites || []}
            view={view}
          />
        )}

        {/* Pagination - Design System v2.0 */}
        {!showEmptyState && totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={data?.total || 0}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        )}
      </div>
    </div>
  )
}

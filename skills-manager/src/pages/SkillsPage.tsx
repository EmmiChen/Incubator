import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, ChevronDown, X, SlidersHorizontal, ArrowRight } from 'lucide-react'
import { SkillGrid } from '@/components/skills/SkillGrid'
import { ViewSwitcher } from '@/components/skills/ViewSwitcher'
import { SkeletonList } from '@/components/ui/skeleton'
import { EmptyState, NoSearchResults } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills, fetchCategories } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import { skillToasts } from '@/lib/toast'
import { useDebounce } from '@/hooks/useDebounce'
import type { SortOption } from '@/types'
import { cn } from '@/lib/utils'

/**
 * Skills 浏览页 - Design System v3.0
 * 
 * 布局:
 * 1. 页面标题
 * 2. 搜索与筛选栏
 * 3. 结果统计与筛选标签
 * 4. Skills 网格
 * 5. 分页组件
 */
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

  // Debounce search input
  const debouncedSearch = useDebounce(search, 300)

  // Update URL when category changes
  useEffect(() => {
    if (category) {
      setSearchParams({ category })
    } else {
      setSearchParams({})
    }
  }, [category, setSearchParams])

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [category, debouncedSearch, sort, order])

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  // Fetch skills with pagination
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

  // Determine empty states
  const showEmptyState = !isLoading && (data?.skills?.length === 0)
  const showNoResults = showEmptyState && (debouncedSearch || category)

  // Get selected category name
  const selectedCategoryName = category 
    ? categories.find(c => c.id === category)?.name || category 
    : null

  return (
    <div className="min-h-screen">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            浏览 Skills
          </h1>
          <p className="text-muted-foreground text-lg">
            探索来自各个领域的优质 Skills，提升你的工作效率
          </p>
        </div>

        {/* 搜索与筛选栏 */}
        <div className="mb-6 space-y-4">
          {/* 搜索与视图切换 */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1 relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="搜索 Skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-border/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-base transition-all duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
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
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* 分类筛选 */}
                <div>
                  <label className="block text-sm font-medium mb-3">分类</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setCategory(null)}
                      className={cn(
                        'w-full text-left px-4 py-2 rounded-lg text-sm transition-colors',
                        !category 
                          ? 'bg-primary text-white' 
                          : 'bg-muted/50 hover:bg-muted'
                      )}
                    >
                      全部
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setCategory(cat.id)}
                        className={cn(
                          'w-full text-left px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2',
                          category === cat.id 
                            ? 'bg-primary text-white' 
                            : 'bg-muted/50 hover:bg-muted'
                        )}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                        <span className="ml-auto text-muted-foreground">({cat.count})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 排序 */}
                <div>
                  <label className="block text-sm font-medium mb-3">排序方式</label>
                  <div className="relative">
                    <select
                      value={`${sort}-${order}`}
                      onChange={(e) => {
                        const [newSort, newOrder] = e.target.value.split('-') as [SortOption, 'asc' | 'desc']
                        setSort(newSort)
                        setOrder(newOrder)
                      }}
                      className="w-full h-10 pl-4 pr-10 rounded-lg border border-border bg-white/50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer appearance-none"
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

                {/* 每页数量 */}
                <div>
                  <label className="block text-sm font-medium mb-3">每页数量</label>
                  <div className="relative">
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value))
                        setCurrentPage(1)
                      }}
                      className="w-full h-10 pl-4 pr-10 rounded-lg border border-border bg-white/50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer appearance-none"
                    >
                      <option value={6}>6 个</option>
                      <option value={12}>12 个</option>
                      <option value={24}>24 个</option>
                      <option value={48}>48 个</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* 清除筛选 */}
                {hasActiveFilters && (
                  <div className="flex items-end">
                    <Button
                      variant="ghost"
                      onClick={clearFilters}
                      className="w-full"
                    >
                      <X className="w-4 h-4 mr-2" />
                      清除全部筛选
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 结果统计与筛选标签 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border/50">
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              共 <span className="font-semibold text-foreground">{data?.total || 0}</span> 个 Skills
            </p>
            
            {/* 活跃筛选标签 */}
            {selectedCategoryName && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                分类: {selectedCategoryName}
                <button 
                  onClick={() => setCategory(null)}
                  className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            
            {debouncedSearch && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">
                搜索: {debouncedSearch}
                <button 
                  onClick={() => setSearch('')}
                  className="ml-1 hover:bg-secondary/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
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
          <SkeletonList count={itemsPerPage} />
        ) : showNoResults ? (
          <NoSearchResults query={debouncedSearch || category || ''} />
        ) : showEmptyState ? (
          <EmptyState
            variant="skills"
            title="暂无 Skills"
            description="这里还没有任何 Skills，敬请期待"
          />
        ) : (
          <SkillGrid
            skills={data?.skills || []}
            isLoading={isLoading}
            onFavorite={handleFavorite}
            favorites={user?.favorites || []}
            view={view}
          />
        )}

        {/* Pagination */}
        {!showEmptyState && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, data?.total || 0)} / {data?.total || 0}
            </div>
            
            <div className="flex items-center gap-2">
              {/* 上一页 */}
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              >
                上一页
              </Button>
              
              {/* 页码 */}
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let page: number
                  if (totalPages <= 5) {
                    page = i + 1
                  } else if (currentPage <= 3) {
                    page = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + i
                  } else {
                    page = currentPage - 2 + i
                  }
                  
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        'w-10 h-10 rounded-lg text-sm font-medium transition-colors',
                        currentPage === page
                          ? 'bg-primary text-white'
                          : 'bg-white/50 dark:bg-gray-900/50 hover:bg-muted'
                      )}
                    >
                      {page}
                    </button>
                  )
                })}
              </div>
              
              {/* 下一页 */}
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              >
                下一页
              </Button>
            </div>
            
            {/* 跳转 */}
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-muted-foreground">跳转至</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const page = parseInt(e.target.value)
                  if (page >= 1 && page <= totalPages) {
                    setCurrentPage(page)
                  }
                }}
                className="w-16 h-10 text-center rounded-lg border border-border bg-white/50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span className="text-sm text-muted-foreground">/ {totalPages}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

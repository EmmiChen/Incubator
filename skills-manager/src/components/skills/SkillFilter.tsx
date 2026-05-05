import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { cn, getCategoryIcon } from '@/lib/utils'
import type { Category, SortOption } from '@/types'

interface SkillFilterProps {
  categories: Category[]
  selectedCategory: string | null
  selectedTags: string[]
  searchQuery: string
  sortBy: SortOption
  sortOrder: 'asc' | 'desc'
  onCategoryChange: (category: string | null) => void
  onTagsChange: (tags: string[]) => void
  onSearchChange: (search: string) => void
  onSortChange: (sort: SortOption) => void
  onOrderChange: (order: 'asc' | 'desc') => void
  onClearFilters: () => void
  totalResults: number
}

export function SkillFilter({
  categories,
  selectedCategory,
  selectedTags,
  searchQuery,
  sortBy,
  sortOrder,
  onCategoryChange,
  onTagsChange,
  onSearchChange,
  onSortChange,
  onOrderChange,
  onClearFilters,
  totalResults,
}: SkillFilterProps) {
  const hasActiveFilters = selectedCategory || selectedTags.length > 0 || searchQuery

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="搜索 Skills..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-12 text-base"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
              !selectedCategory
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted hover:bg-muted/80'
            )}
          >
            全部
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(isSelected ? null : cat.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2',
                  isSelected
                    ? 'bg-gradient-to-r from-primary to-purple-600 text-white shadow-md'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                <span>{getCategoryIcon(cat.id)}</span>
                <span>{cat.name}</span>
                <span className="text-xs opacity-70">({cat.count})</span>
              </button>
            )
          })}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 ml-auto">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <Select value={sortBy} onValueChange={(v: string) => onSortChange(v as SortOption)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="排序方式" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="installs">安装量</SelectItem>
              <SelectItem value="rating">评分</SelectItem>
              <SelectItem value="recent">最新</SelectItem>
              <SelectItem value="name">名称</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOrder} onValueChange={(v: string) => onOrderChange(v as 'asc' | 'desc')}>
            <SelectTrigger className="w-[100px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">降序</SelectItem>
              <SelectItem value="asc">升序</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters & Results Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          {selectedTags.map((tag) => (
            <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => onTagsChange(selectedTags.filter(t => t !== tag))}>
              {tag}
              <X className="w-3 h-3 ml-1" />
            </Badge>
          ))}
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              清除筛选
            </Button>
          )}
        </div>
        <span className="text-sm text-muted-foreground">
          共找到 <span className="font-semibold text-foreground">{totalResults}</span> 个结果
        </span>
      </div>
    </div>
  )
}

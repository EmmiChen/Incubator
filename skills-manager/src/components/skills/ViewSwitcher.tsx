import { LayoutGrid, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ViewSwitcherProps {
  view: 'grid' | 'list'
  onViewChange: (view: 'grid' | 'list') => void
}

export function ViewSwitcher({ view, onViewChange }: ViewSwitcherProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
      <Button
        variant={view === 'grid' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('grid')}
        className={cn(
          'gap-2 px-3',
          view === 'grid' && 'bg-background shadow-sm'
        )}
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="hidden sm:inline">网格</span>
      </Button>
      <Button
        variant={view === 'list' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('list')}
        className={cn(
          'gap-2 px-3',
          view === 'list' && 'bg-background shadow-sm'
        )}
      >
        <List className="w-4 h-4" />
        <span className="hidden sm:inline">列表</span>
      </Button>
    </div>
  )
}

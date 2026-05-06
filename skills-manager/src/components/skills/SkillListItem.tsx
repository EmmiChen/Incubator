import { Link } from 'react-router-dom'
import { 
  Star, Download, Clock, Tag, ChevronRight, User, 
  Bot, Sparkles, Code2, Container, Server, Palette,
  GitBranch, TestTube, Database, Cloud, Shield, 
  Lock, Terminal, LineChart, PieChart, Activity,
  Hammer, Wand2, MessageSquare, Rocket, FileText,
  Blocks, BarChart3, Layers, Webhook, GitPullRequestDraft,
  Box, Cpu
} from 'lucide-react'
import { cn, formatNumber, formatDate, getCategoryColor } from '@/lib/utils'
import type { FlatSkill } from '@/types'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

/**
 * 根据 Skill 名称和分类获取图标组件
 */
function getSkillIconComponent(skillName: string, category: string): LucideIcon {
  const lowerName = skillName.toLowerCase()
  const lowerCategory = category.toLowerCase()
  
  if (lowerName.includes('code-review')) return GitPullRequestDraft
  if (lowerName.includes('ai') || lowerName.includes('ml') || lowerName.includes('machine')) return Brain
  if (lowerName.includes('devops') || lowerName.includes('docker') || lowerName.includes('container')) return Container
  if (lowerName.includes('frontend') || lowerName.includes('react') || lowerName.includes('vue')) return Palette
  if (lowerName.includes('backend') || lowerName.includes('server')) return Server
  if (lowerName.includes('agent')) return Bot
  if (lowerName.includes('assistant')) return MessageSquare
  if (lowerName.includes('generator')) return Wand2
  if (lowerName.includes('optimizer') || lowerName.includes('optimize')) return Zap
  if (lowerName.includes('analyzer') || lowerName.includes('analytics')) return LineChart
  if (lowerName.includes('builder') || lowerName.includes('build')) return Hammer
  if (lowerName.includes('deploy')) return Rocket
  if (lowerName.includes('test')) return TestTube
  if (lowerName.includes('lint') || lowerName.includes('quality')) return Shield
  if (lowerName.includes('security')) return Lock
  if (lowerName.includes('database')) return Database
  if (lowerName.includes('api')) return Cloud
  if (lowerName.includes('cli') || lowerName.includes('command')) return Terminal
  if (lowerName.includes('git') || lowerName.includes('version')) return GitBranch
  if (lowerName.includes('monitor')) return Activity
  if (lowerName.includes('chart') || lowerName.includes('report')) return PieChart
  if (lowerName.includes('doc') || lowerName.includes('readme')) return FileText
  if (lowerName.includes('arch')) return Blocks
  if (lowerName.includes('ui') || lowerName.includes('component')) return Layers
  if (lowerName.includes('webhook')) return Webhook
  if (lowerName.includes('productivity')) return Sparkles
  if (lowerName.includes('code')) return Code2
  if (lowerName.includes('cpu') || lowerName.includes('chip')) return Cpu
  
  if (lowerCategory.includes('ai') || lowerCategory.includes('ml')) return Brain
  if (lowerCategory.includes('devops')) return Container
  if (lowerCategory.includes('frontend')) return Palette
  if (lowerCategory.includes('backend')) return Server
  if (lowerCategory.includes('productivity')) return Zap
  if (lowerCategory.includes('architecture')) return Blocks
  if (lowerCategory.includes('project')) return BarChart3
  if (lowerCategory.includes('ui') || lowerCategory.includes('ux')) return Layers
  
  return Box
}

interface SkillListItemProps {
  skill: FlatSkill
  onFavorite?: (skillId: string) => void
  isFavorited?: boolean
  className?: string
}

export function SkillListItem({ skill, onFavorite, isFavorited, className }: SkillListItemProps) {
  const gradientClass = getCategoryColor(skill.category)
  const IconComponent = getSkillIconComponent(skill.name, skill.category)

  return (
    <article
      className={cn(
        'group flex items-center gap-4 p-4 rounded-xl',
        'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
        'transition-all duration-300',
        'hover:shadow-lg hover:border-primary/30',
        className
      )}
    >
      {/* Icon - Lucide 图标 */}
      <div
        className={cn(
          'w-14 h-14 rounded-xl flex items-center justify-center shrink-0',
          'bg-gradient-to-br shadow-lg',
          gradientClass,
          'transition-transform duration-200 group-hover:scale-110'
        )}
      >
        <IconComponent className="w-7 h-7 text-white" />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4 mb-1">
          <div>
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
              {skill.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {skill.description}
            </p>
          </div>
          
          {/* Favorite Button */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(skill.id)
              }}
              className={cn(
                'p-2 rounded-full transition-all duration-200 shrink-0',
                'hover:scale-110',
                isFavorited
                  ? 'text-yellow-500 hover:text-yellow-600'
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
            </button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {skill.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {skill.author}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            {skill.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-3 h-3" />
            {formatNumber(skill.installs)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(skill.updatedAt)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Badge variant="outline">v{skill.version}</Badge>
        <Link
          to={`/skills/${skill.id}`}
          className={cn(
            'flex items-center gap-1 px-3 py-2 rounded-lg',
            'text-sm font-medium text-primary',
            'bg-primary/10 hover:bg-primary/20',
            'transition-all duration-200'
          )}
        >
          查看
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  )
}

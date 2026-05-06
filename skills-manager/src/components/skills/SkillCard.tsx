import { Link } from 'react-router-dom'
import { 
  Star, Download, Clock, Tag, ChevronRight, Zap, 
  Bot, Sparkles, Code2, Container, Server, Palette,
  GitBranch, TestTube, Database, Cloud, Shield, 
  Lock, Terminal, LineChart, PieChart, Activity,
  Hammer, Wand2, MessageSquare, Rocket, FileText,
  Blocks, BarChart3, Layers, Webhook, GitPullRequestDraft,
  Box, Cpu, Brain
} from 'lucide-react'
import { cn, formatNumber, formatDate, getCategoryColor } from '@/lib/utils'
import type { FlatSkill } from '@/types'
import type { LucideIcon } from 'lucide-react'

/**
 * 根据 Skill 名称和分类获取图标组件和Emoji
 */
function getSkillIconData(skillName: string, category: string): { icon: LucideIcon; emoji: string; gradient: string } {
  const lowerName = skillName.toLowerCase()
  const lowerCategory = category.toLowerCase()
  
  // AI/ML
  if (lowerName.includes('ai') || lowerName.includes('ml') || lowerName.includes('machine') || lowerName.includes('llm') || lowerName.includes('gpt')) {
    return { icon: Brain, emoji: '🤖', gradient: 'from-violet-500 via-purple-500 to-fuchsia-500' }
  }
  if (lowerName.includes('devops') || lowerName.includes('docker') || lowerName.includes('container') || lowerName.includes('k8s')) {
    return { icon: Container, emoji: '🚀', gradient: 'from-emerald-500 via-teal-500 to-cyan-500' }
  }
  if (lowerName.includes('frontend') || lowerName.includes('react') || lowerName.includes('vue') || lowerName.includes('ui')) {
    return { icon: Palette, emoji: '🎨', gradient: 'from-pink-500 via-rose-500 to-red-500' }
  }
  if (lowerName.includes('backend') || lowerName.includes('server') || lowerName.includes('api')) {
    return { icon: Server, emoji: '⚙️', gradient: 'from-orange-500 via-amber-500 to-yellow-500' }
  }
  if (lowerName.includes('agent')) {
    return { icon: Bot, emoji: '🤖', gradient: 'from-blue-500 via-indigo-500 to-violet-500' }
  }
  if (lowerName.includes('code-review')) {
    return { icon: GitPullRequestDraft, emoji: '🔍', gradient: 'from-sky-500 via-blue-500 to-indigo-500' }
  }
  if (lowerName.includes('assistant')) {
    return { icon: MessageSquare, emoji: '💬', gradient: 'from-green-500 via-emerald-500 to-teal-500' }
  }
  if (lowerName.includes('generator')) {
    return { icon: Wand2, emoji: '✨', gradient: 'from-yellow-400 via-amber-400 to-orange-400' }
  }
  if (lowerName.includes('optimizer') || lowerName.includes('optimize')) {
    return { icon: Zap, emoji: '⚡', gradient: 'from-yellow-500 via-amber-500 to-orange-500' }
  }
  if (lowerName.includes('analyzer') || lowerName.includes('analytics')) {
    return { icon: LineChart, emoji: '📊', gradient: 'from-cyan-500 via-blue-500 to-indigo-500' }
  }
  if (lowerName.includes('builder') || lowerName.includes('build')) {
    return { icon: Hammer, emoji: '🔨', gradient: 'from-stone-500 via-gray-500 to-slate-500' }
  }
  if (lowerName.includes('deploy')) {
    return { icon: Rocket, emoji: '🚀', gradient: 'from-red-500 via-orange-500 to-amber-500' }
  }
  if (lowerName.includes('test')) {
    return { icon: TestTube, emoji: '🧪', gradient: 'from-green-400 via-emerald-400 to-teal-400' }
  }
  if (lowerName.includes('lint') || lowerName.includes('quality')) {
    return { icon: Shield, emoji: '🛡️', gradient: 'from-slate-500 via-gray-500 to-zinc-500' }
  }
  if (lowerName.includes('security')) {
    return { icon: Lock, emoji: '🔒', gradient: 'from-red-600 via-rose-600 to-pink-600' }
  }
  if (lowerName.includes('database')) {
    return { icon: Database, emoji: '🗄️', gradient: 'from-blue-600 via-indigo-600 to-violet-600' }
  }
  if (lowerName.includes('cli') || lowerName.includes('command')) {
    return { icon: Terminal, emoji: '💻', gradient: 'from-gray-600 via-slate-600 to-zinc-600' }
  }
  if (lowerName.includes('git') || lowerName.includes('version')) {
    return { icon: GitBranch, emoji: '🔀', gradient: 'from-orange-500 via-red-500 to-pink-500' }
  }
  if (lowerName.includes('monitor')) {
    return { icon: Activity, emoji: '📈', gradient: 'from-green-500 via-emerald-500 to-cyan-500' }
  }
  if (lowerName.includes('chart') || lowerName.includes('report')) {
    return { icon: PieChart, emoji: '📊', gradient: 'from-pink-500 via-rose-500 to-red-500' }
  }
  if (lowerName.includes('doc') || lowerName.includes('readme')) {
    return { icon: FileText, emoji: '📝', gradient: 'from-blue-400 via-sky-400 to-cyan-400' }
  }
  if (lowerName.includes('arch')) {
    return { icon: Blocks, emoji: '🏗️', gradient: 'from-indigo-500 via-purple-500 to-fuchsia-500' }
  }
  if (lowerName.includes('component')) {
    return { icon: Layers, emoji: '🎛️', gradient: 'from-cyan-500 via-blue-500 to-indigo-500' }
  }
  if (lowerName.includes('webhook')) {
    return { icon: Webhook, emoji: '🪝', gradient: 'from-violet-500 via-purple-500 to-pink-500' }
  }
  if (lowerName.includes('productivity')) {
    return { icon: Sparkles, emoji: '⭐', gradient: 'from-yellow-400 via-amber-400 to-orange-400' }
  }
  if (lowerName.includes('code')) {
    return { icon: Code2, emoji: '💻', gradient: 'from-blue-500 via-cyan-500 to-teal-500' }
  }
  if (lowerName.includes('cpu') || lowerName.includes('chip')) {
    return { icon: Cpu, emoji: '⚡', gradient: 'from-green-500 via-emerald-500 to-teal-500' }
  }
  
  // 按分类匹配
  if (lowerCategory.includes('ai') || lowerCategory.includes('ml')) {
    return { icon: Brain, emoji: '🤖', gradient: 'from-violet-500 via-purple-500 to-fuchsia-500' }
  }
  if (lowerCategory.includes('devops')) {
    return { icon: Container, emoji: '🚀', gradient: 'from-emerald-500 via-teal-500 to-cyan-500' }
  }
  if (lowerCategory.includes('frontend')) {
    return { icon: Palette, emoji: '🎨', gradient: 'from-pink-500 via-rose-500 to-red-500' }
  }
  if (lowerCategory.includes('backend')) {
    return { icon: Server, emoji: '⚙️', gradient: 'from-orange-500 via-amber-500 to-yellow-500' }
  }
  if (lowerCategory.includes('productivity')) {
    return { icon: Zap, emoji: '⚡', gradient: 'from-yellow-500 via-amber-500 to-orange-500' }
  }
  if (lowerCategory.includes('architecture')) {
    return { icon: Blocks, emoji: '🏗️', gradient: 'from-indigo-500 via-purple-500 to-fuchsia-500' }
  }
  if (lowerCategory.includes('project')) {
    return { icon: BarChart3, emoji: '📋', gradient: 'from-teal-500 via-cyan-500 to-blue-500' }
  }
  if (lowerCategory.includes('ui') || lowerCategory.includes('ux')) {
    return { icon: Layers, emoji: '🎛️', gradient: 'from-cyan-500 via-blue-500 to-indigo-500' }
  }
  
  // 默认
  return { icon: Box, emoji: '📦', gradient: 'from-gray-500 via-slate-500 to-zinc-500' }
}

/**
 * 渲染高级彩色图标
 */
function ColorfulIconBadge({ skillName, category, size = 'normal' }: { skillName: string; category: string; size?: 'small' | 'normal' | 'large' }) {
  const { icon: IconComponent, emoji, gradient } = getSkillIconData(skillName, category)
  
  const sizeClasses = {
    small: 'w-10 h-10 text-lg',
    normal: 'w-14 h-14 text-xl',
    large: 'w-16 h-16 text-2xl'
  }
  
  const iconSizes = {
    small: 'w-5 h-5',
    normal: 'w-7 h-7',
    large: 'w-8 h-8'
  }
  
  return (
    <div className="relative">
      {/* 外层光晕 */}
      <div className={`
        absolute inset-0 ${sizeClasses[size]} rounded-2xl
        bg-gradient-to-br ${gradient}
        blur-lg opacity-50 animate-pulse
        group-hover:opacity-75 transition-opacity duration-300
      `} />
      
      {/* 主背景 */}
      <div className={`
        relative ${sizeClasses[size]} rounded-2xl
        bg-gradient-to-br ${gradient}
        shadow-lg flex items-center justify-center
        transition-all duration-200 group-hover:scale-110
      `}>
        {/* 内层渐变叠加 */}
        <div className="absolute inset-0 rounded-2xl bg-white/20" />
        
        {/* 图标 */}
        <IconComponent className={`${iconSizes[size]} text-white drop-shadow-lg relative z-10`} />
        
        {/* Emoji 覆盖层（可选显示） */}
        <span className="absolute -bottom-1 -right-1 text-xs bg-white dark:bg-gray-900 rounded-full w-5 h-5 flex items-center justify-center shadow-md">
          {emoji}
        </span>
      </div>
    </div>
  )
}

/**
 * SkillCard 组件 - Design System v3.0
 * 
 * 特性:
 * - 智能图标选择（基于名称和分类）
 * - 分类渐变色标识
 * - 悬停动画效果
 * - 收藏功能支持
 * - 玻璃态效果
 */
interface SkillCardProps {
  skill: FlatSkill
  onFavorite?: (skillId: string) => void
  isFavorited?: boolean
  className?: string
  variant?: 'default' | 'compact' | 'featured'
}

export function SkillCard({ skill, onFavorite, isFavorited, className, variant = 'default' }: SkillCardProps) {
  const gradientClass = getCategoryColor(skill.category)

  if (variant === 'compact') {
    return (
      <article 
        className={cn(
          'group flex items-center gap-4 p-4 rounded-xl',
          'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
          'transition-all duration-300',
          'hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5',
          className
        )}
      >
        {/* Icon - 高级彩色图标 */}
        <ColorfulIconBadge skillName={skill.name} category={skill.category} size="small" />
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base group-hover:text-primary transition-colors truncate">
            {skill.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{skill.author}</p>
        </div>
        
        {/* Stats */}
        <div className="hidden sm:flex items-center gap-4 text-sm text-muted-foreground shrink-0">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            {skill.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-4 h-4" />
            {formatNumber(skill.installs)}
          </span>
        </div>
        
        {/* Favorite */}
        {onFavorite && (
          <button
            onClick={(e) => {
              e.preventDefault()
              onFavorite(skill.id)
            }}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              'hover:bg-accent/50',
              isFavorited 
                ? 'text-yellow-500'  
                : 'text-muted-foreground hover:text-primary'
            )}
          >
            <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
          </button>
        )}
        
        {/* Arrow */}
        <Link
          to={`/skills/${skill.id}`}
          className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      </article>
    )
  }

  return (
    <article 
      className={cn(
        'group relative rounded-2xl overflow-hidden',
        'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
        'transition-all duration-300',
        'hover:shadow-xl hover:-translate-y-1',
        'hover:border-primary/30',
        className
      )}
    >
      {/* Gradient Header - 分类颜色标识 */}
      <div className={cn('h-1.5 bg-gradient-to-r', gradientClass)} />
      
      <div className="p-5 md:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 md:gap-4">
            {/* Icon Badge - 高级彩色图标 */}
            <ColorfulIconBadge skillName={skill.name} category={skill.category} size="large" />
            <div className="min-w-0">
              <h3 className="font-semibold text-lg md:text-xl group-hover:text-primary transition-colors truncate">
                {skill.name}
              </h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <span className="truncate">{skill.author}</span>
              </p>
            </div>
          </div>
          
          {/* Favorite Button */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(skill.id)
              }}
              aria-label={isFavorited ? '取消收藏' : '收藏'}
              className={cn(
                'p-2 rounded-xl transition-all duration-200',
                'hover:scale-110 hover:bg-accent/50',
                isFavorited 
                  ? 'text-yellow-500 hover:text-yellow-600' 
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Star className={cn('w-5 h-5', isFavorited && 'fill-current')} />
            </button>
          )}
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-muted-foreground line-clamp-2 md:line-clamp-3 mb-4 min-h-[2.5rem]">
          {skill.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skill.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag} 
              className={cn(
                'inline-flex items-center gap-1 px-2.5 py-1',
                'text-xs font-medium rounded-lg',
                'bg-muted/80 text-muted-foreground',
                'group-hover:bg-primary/10 group-hover:text-primary transition-colors'
              )}
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
          {skill.tags.length > 3 && (
            <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg border border-border text-muted-foreground">
              +{skill.tags.length - 3}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4 pb-4 border-b border-border/50">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium text-foreground">{skill.rating.toFixed(1)}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              <span className="font-medium text-foreground">{formatNumber(skill.installs)}</span>
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDate(skill.updatedAt)}
          </span>
        </div>

        {/* Version & Link */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg bg-muted/80 text-muted-foreground">
            v{skill.version}
          </span>
          <Link
            to={`/skills/${skill.id}`}
            className={cn(
              'flex items-center gap-1.5 text-sm font-medium text-primary',
              'hover:gap-2.5 transition-all duration-200',
              'group/link'
            )}
            aria-label={`查看 ${skill.name} 详情`}
          >
            查看详情
            <ChevronRight className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
      
      {/* Hover Effect - 渐变边框 */}
      <div className={cn(
        'absolute inset-0 rounded-2xl pointer-events-none',
        'bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5',
        'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
      )} />
    </article>
  )
}

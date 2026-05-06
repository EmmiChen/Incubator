import { useState } from 'react'
import { useNavigate, Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Download, Clock, Tag, ExternalLink, Github, Heart, Book, Code2, History, FileText, Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SkeletonDetail } from '@/components/ui/skeleton'
import { useQuery } from '@tanstack/react-query'
import { fetchSkillById, fetchSkills } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import { skillToasts, toasts } from '@/lib/toast'
import { formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '@/lib/utils'

/**
 * Skill 详情页 - Design System v3.0
 * 
 * 布局:
 * 1. 面包屑导航
 * 2. 主内容区（左侧：基本信息、文档、版本）
 * 3. 侧边栏（右侧：快速信息、安装、相关操作）
 */

// Mock version history data
const mockVersionHistory = [
  { version: '3.0.0', date: '2024-03-22', changes: '全新 UI 界面，性能大幅提升，支持多语言' },
  { version: '2.5.0', date: '2024-02-15', changes: '新增批量处理功能，修复多个 bug' },
  { version: '2.0.0', date: '2024-01-10', changes: '支持自定义工作流，API 全面升级' },
  { version: '1.5.0', date: '2023-12-01', changes: '新增模板市场，问题反馈系统' },
]

// Mock README content
const mockReadme = (name: string, description: string) => `# ${name}

${description}

## 功能特点

- 🚀 **快速集成** - 一键安装，开箱即用
- 🎯 **智能推荐** - 基于上下文的智能建议
- ⚡ **性能优化** - 高效的算法和缓存策略
- 🔧 **可扩展** - 支持自定义插件和扩展

## 快速开始

\`\`\`bash
# 安装
npx skill-cli install ${name}

# 初始化
skill-cli init ${name}
\`\`\`

## 基本用法

\`\`\`typescript
import { ${name.replace(/-/g, '')} } from '${name}';

// 创建实例
const skill = new ${name.replace(/-/g, '').charAt(0).toUpperCase() + name.replace(/-/g, '').slice(1)}({
  apiKey: process.env.API_KEY,
});

// 执行任务
const result = await skill.execute({
  task: 'your-task-here',
});
\`\`\`

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件
`

export function SkillDetailPage() {
  const navigate = useNavigate()
  const { id: actualId } = useParams<{ id: string }>()

  const { user, addFavorite, removeFavorite } = useAuthStore()
  const isFavorited = user?.favorites.includes(actualId || '') || false
  const [activeTab, setActiveTab] = useState('description')
  const [copied, setCopied] = useState(false)

  const { data: skill, isLoading } = useQuery({
    queryKey: ['skill', actualId],
    queryFn: () => fetchSkillById(actualId!),
    enabled: !!actualId,
  })

  const { data: relatedSkills } = useQuery({
    queryKey: ['skills', 'related', skill?.category],
    queryFn: () => fetchSkills({ category: skill?.category, limit: 4 }),
    enabled: !!skill?.category,
  })

  const handleFavorite = () => {
    if (!user) {
      skillToasts.favorite.requireLogin()
      return
    }
    
    if (isFavorited) {
      removeFavorite(actualId!)
      skillToasts.favorite.remove(skill?.name || 'Skill')
    } else {
      addFavorite(actualId!)
      skillToasts.favorite.add(skill?.name || 'Skill')
    }
  }

  const handleInstall = () => {
    skillToasts.install.start(skill?.name || 'Skill')
    
    setTimeout(() => {
      toasts.dismiss()
      skillToasts.install.success(skill?.name || 'Skill')
    }, 1500)
  }

  const handleCopyCommand = async () => {
    const command = `npx skill-cli install ${skill?.name || ''}`
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const gradientClass = getCategoryColor(skill?.category || '')
  const icon = getCategoryIcon(skill?.category || '')
  const readmeContent = skill?.readme || mockReadme(skill?.name || '', skill?.description || '')

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
        <div className="container mx-auto px-4 py-8 relative">
          <SkeletonDetail />
        </div>
      </div>
    )
  }

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Skill 不存在</h1>
          <Link to="/skills">
            <Button>返回浏览</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative">
        {/* Breadcrumbs */}
        <nav className="mb-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">首页</Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/skills" className="text-muted-foreground hover:text-primary transition-colors">浏览 Skills</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{skill.name}</span>
          </div>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 overflow-hidden">
              {/* 渐变条 */}
              <div className={cn('h-1.5 bg-gradient-to-r', gradientClass)} />
              
              <div className="p-6">
                {/* 标题区 */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={cn(
                    'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl shadow-lg',
                    gradientClass
                  )}>
                    {icon}
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold mb-1">{skill.name}</h1>
                    <p className="text-muted-foreground">by {skill.author}</p>
                  </div>
                  <Button
                    variant={isFavorited ? 'default' : 'outline'}
                    size="lg"
                    onClick={handleFavorite}
                    className="gap-2"
                  >
                    <Heart className={cn('w-5 h-5', isFavorited && 'fill-current')} />
                    {isFavorited ? '已收藏' : '收藏'}
                  </Button>
                </div>

                <p className="text-lg mb-6">{skill.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {skill.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 text-sm">
                  <span className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    {skill.rating.toFixed(1)} 评分
                  </span>
                  <span className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    {formatNumber(skill.installs)} 安装
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    更新于 {formatDate(skill.updatedAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Tabs Card */}
            <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b border-border/50">
                {[
                  { id: 'description', label: '描述', icon: FileText },
                  { id: 'documentation', label: '文档', icon: Book },
                  { id: 'versions', label: '版本', icon: History },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors',
                      activeTab === tab.id
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {/* Description Tab */}
                {activeTab === 'description' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">简介</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-3">功能特点</h3>
                      <ul className="space-y-3">
                        {[
                          { emoji: '🚀', text: '快速集成，一键安装，开箱即用' },
                          { emoji: '🎯', text: '智能推荐，基于上下文的智能建议' },
                          { emoji: '⚡', text: '性能优化，高效的算法和缓存策略' },
                          { emoji: '🔧', text: '可扩展，支持自定义插件和扩展' },
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-xl">{item.emoji}</span>
                            <span className="text-muted-foreground">{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Documentation Tab */}
                {activeTab === 'documentation' && (
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ className, children, ...props }) {
                          const match = /language-(\w+)/.exec(className || '')
                          const isInline = !match
                          
                          return isInline ? (
                            <code className="px-1.5 py-0.5 bg-muted rounded text-sm font-mono">
                              {children}
                            </code>
                          ) : (
                            <pre className="p-4 rounded-xl bg-gray-900 text-gray-100 overflow-x-auto">
                              <code className="text-sm font-mono">
                                {String(children).replace(/\n$/, '')}
                              </code>
                            </pre>
                          )
                        },
                        h1: ({ children }) => <h1 className="text-2xl font-bold mb-4">{children}</h1>,
                        h2: ({ children }) => <h2 className="text-xl font-semibold mt-6 mb-3">{children}</h2>,
                        h3: ({ children }) => <h3 className="text-lg font-semibold mt-4 mb-2">{children}</h3>,
                        p: ({ children }) => <p className="mb-4 text-muted-foreground">{children}</p>,
                        ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-1">{children}</ul>,
                        li: ({ children }) => <li className="text-muted-foreground">{children}</li>,
                        table: ({ children }) => (
                          <div className="overflow-x-auto mb-4">
                            <table className="min-w-full divide-y divide-border">{children}</table>
                          </div>
                        ),
                        th: ({ children }) => <th className="px-4 py-2 text-left font-semibold bg-muted/50">{children}</th>,
                        td: ({ children }) => <td className="px-4 py-2 border-t border-border/50">{children}</td>,
                      }}
                    >
                      {readmeContent}
                    </ReactMarkdown>
                  </div>
                )}

                {/* Versions Tab */}
                {activeTab === 'versions' && (
                  <div className="space-y-4">
                    {mockVersionHistory.map((item, index) => (
                      <div
                        key={item.version}
                        className={cn(
                          'relative pl-6 pb-6 border-l-2',
                          index === 0 ? 'border-primary' : 'border-border',
                          'last:pb-0 last:border-l-transparent'
                        )}
                      >
                        {/* Timeline dot */}
                        <div className={cn(
                          'absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2',
                          index === 0
                            ? 'bg-primary border-primary'
                            : 'bg-background border-muted-foreground'
                        )} />
                        
                        <div className="flex items-center gap-3 mb-2">
                          <span className={cn(
                            'px-3 py-1 rounded-full text-sm font-medium',
                            index === 0 
                              ? 'bg-primary text-white' 
                              : 'bg-muted text-muted-foreground'
                          )}>
                            v{item.version}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(item.date)}
                          </span>
                          {index === 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs">
                              最新
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {item.changes}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 p-6">
              <h3 className="text-lg font-semibold mb-4">基本信息</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">版本</span>
                  <span className="font-medium">v{skill.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">分类</span>
                  <span>{getCategoryIcon(skill.category)} {skill.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">作者</span>
                  <span>{skill.author}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">创建时间</span>
                  <span>{formatDate(skill.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Install */}
            <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                安装
              </h3>
              <div className="relative mb-4">
                <code className="block w-full p-4 rounded-xl bg-gray-900 text-gray-100 font-mono text-sm overflow-x-auto">
                  npx skill-cli install {skill.name}
                </code>
                <button
                  onClick={handleCopyCommand}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
                  aria-label="复制命令"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <Button 
                className="w-full gap-2" 
                onClick={handleInstall}
              >
                <Download className="w-4 h-4" />
                安装 Skill
              </Button>
            </div>

            {/* Actions */}
            <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 p-6">
              <h3 className="text-lg font-semibold mb-4">相关链接</h3>
              <div className="space-y-3">
                <button 
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left"
                >
                  <Github className="w-5 h-5 text-muted-foreground" />
                  <span>查看源代码</span>
                  <ExternalLink className="w-4 h-4 ml-auto text-muted-foreground" />
                </button>
                <button 
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left"
                >
                  <Book className="w-5 h-5 text-muted-foreground" />
                  <span>官方文档</span>
                  <ExternalLink className="w-4 h-4 ml-auto text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Skills */}
        {relatedSkills?.skills && relatedSkills.skills.length > 0 && (
          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">相关 Skills</h2>
              <Link to={`/skills?category=${skill.category}`}>
                <Button variant="outline" size="sm" rightIcon={<ExternalLink className="w-4 h-4" />}>
                  查看更多
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedSkills.skills
                .filter(s => s.id !== skill.id)
                .slice(0, 4)
                .map((relatedSkill) => (
                  <Link
                    key={relatedSkill.id}
                    to={`/skills/${relatedSkill.id}`}
                    className="group"
                  >
                    <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-border/50 p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-primary/30">
                      <div className={cn(
                        'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl mb-4',
                        getCategoryColor(relatedSkill.category)
                      )}>
                        {getCategoryIcon(relatedSkill.category)}
                      </div>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {relatedSkill.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {relatedSkill.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          {relatedSkill.rating.toFixed(1)}
                        </span>
                        <span>{formatNumber(relatedSkill.installs)} 安装</span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

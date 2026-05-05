import { useState } from 'react'
import { useNavigate, Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Download, Clock, Tag, ExternalLink, Github, Heart, Book, Code2, History, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { SkillCard } from '@/components/skills/SkillCard'
import { InstallCommand } from '@/components/skills/InstallCommand'
import { CodeBlock } from '@/components/skills/CodeBlock'
import { SkeletonDetail } from '@/components/ui/skeleton'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { useQuery } from '@tanstack/react-query'
import { fetchSkillById, fetchSkills } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import { skillToasts, toasts } from '@/lib/toast'
import { formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '@/lib/utils'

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

## 配置选项

| 选项 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| apiKey | string | - | API 密钥（必填） |
| model | string | gpt-4 | 使用的模型 |
| temperature | number | 0.7 | 生成温度 |

## 示例

\`\`\`typescript
// 完整示例
import { ${name.replace(/-/g, '')} } from '${name}';

async function main() {
  const skill = new ${name.replace(/-/g, '').charAt(0).toUpperCase() + name.replace(/-/g, '').slice(1)}({
    apiKey: process.env.API_KEY,
    model: 'gpt-4',
  });

  const result = await skill.execute({
    task: '分析这段代码的性能',
    code: 'const arr = [1, 2, 3]; arr.map(x => x * 2);',
  });

  console.log(result);
}

main();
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
    
    // Simulate installation
    setTimeout(() => {
      toasts.dismiss()
      skillToasts.install.success(skill?.name || 'Skill')
    }, 1500)
  }

  const handleViewSource = () => {
    toasts.info('源码查看功能开发中', '敬请期待')
  }

  const handleViewDocs = () => {
    // Switch to documentation tab
    setActiveTab('documentation')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <SkeletonDetail />
        </div>
      </div>
    )
  }

  if (!skill) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Skill 不存在</h1>
          <Link to="/skills">
            <Button>返回浏览</Button>
          </Link>
        </div>
      </div>
    )
  }

  const gradientClass = getCategoryColor(skill.category)
  const icon = getCategoryIcon(skill.category)
  const readmeContent = skill.readme || mockReadme(skill.name, skill.description)

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          items={[
            { label: '首页', href: '/' },
            { label: '浏览 Skills', href: '/skills' },
            { label: skill.name },
          ]}
          className="mb-6"
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card>
              <div className={cn('h-1.5 bg-gradient-to-r', gradientClass)} />
              <CardContent className="p-6">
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
                    <Badge key={tag} variant="secondary">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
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
              </CardContent>
            </Card>

            {/* Tabs Content */}
            <Card>
              <CardHeader className="pb-0">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="description" className="gap-2">
                      <FileText className="w-4 h-4" />
                      描述
                    </TabsTrigger>
                    <TabsTrigger value="documentation" className="gap-2">
                      <Book className="w-4 h-4" />
                      文档
                    </TabsTrigger>
                    <TabsTrigger value="versions" className="gap-2">
                      <History className="w-4 h-4" />
                      版本
                    </TabsTrigger>
                  </TabsList>

                  {/* Description Tab */}
                  <TabsContent value="description" className="pt-6">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">简介</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {skill.description}
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-3">功能特点</h3>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-primary">🚀</span>
                            <span>快速集成，一键安装，开箱即用</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">🎯</span>
                            <span>智能推荐，基于上下文的智能建议</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">⚡</span>
                            <span>性能优化，高效的算法和缓存策略</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">🔧</span>
                            <span>可扩展，支持自定义插件和扩展</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Documentation Tab */}
                  <TabsContent value="documentation" className="pt-6">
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
                              <CodeBlock
                                code={String(children).replace(/\n$/, '')}
                                language={match?.[1] || 'text'}
                                showLineNumbers={true}
                              />
                            )
                          }
                        }}
                      >
                        {readmeContent}
                      </ReactMarkdown>
                    </div>
                  </TabsContent>

                  {/* Versions Tab */}
                  <TabsContent value="versions" className="pt-6">
                    <div className="space-y-4">
                      {mockVersionHistory.map((item, index) => (
                        <div
                          key={item.version}
                          className={cn(
                            'relative pl-6 pb-6 border-l-2 border-border',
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
                            <Badge variant={index === 0 ? 'default' : 'outline'}>
                              v{item.version}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {formatDate(item.date)}
                            </span>
                            {index === 0 && (
                              <Badge variant="secondary" className="text-xs">
                                最新
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {item.changes}
                          </p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardHeader>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">版本</span>
                  <Badge>{skill.version}</Badge>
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
              </CardContent>
            </Card>

            {/* Install */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  安装
                </CardTitle>
              </CardHeader>
              <CardContent>
                <InstallCommand
                  skillName={skill.name}
                  version={skill.version}
                />
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full gap-2" 
                  onClick={handleInstall}
                >
                  <Download className="w-4 h-4" />
                  安装
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={handleViewSource}
                >
                  <Github className="w-4 h-4" />
                  源代码
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={handleViewDocs}
                >
                  <ExternalLink className="w-4 h-4" />
                  文档
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Skills */}
        {relatedSkills?.skills && relatedSkills.skills.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6">相关 Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedSkills.skills
                .filter(s => s.id !== skill.id)
                .slice(0, 4)
                .map((relatedSkill) => (
                  <SkillCard key={relatedSkill.id} skill={relatedSkill} />
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

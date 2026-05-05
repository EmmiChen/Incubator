import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Download, Clock, Tag, ExternalLink, Github, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SkillCard } from '@/components/skills/SkillCard'
import { useQuery } from '@tanstack/react-query'
import { fetchSkillById, fetchSkills } from '@/api/skills'
import { useAuthStore } from '@/stores/authStore'
import { formatNumber, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export function SkillDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user, addFavorite, removeFavorite } = useAuthStore()
  const isFavorited = user?.favorites.includes(id || '') || false

  const { data: skill, isLoading } = useQuery({
    queryKey: ['skill', id],
    queryFn: () => fetchSkillById(id!),
    enabled: !!id,
  })

  const { data: relatedSkills } = useQuery({
    queryKey: ['skills', 'related', skill?.category],
    queryFn: () => fetchSkills({ category: skill?.category, limit: 3 }),
    enabled: !!skill?.category,
  })

  const handleFavorite = () => {
    if (!user) {
      window.location.href = '/login'
      return
    }
    if (isFavorited) {
      removeFavorite(id!)
    } else {
      addFavorite(id!)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-8">
            <div className="h-8 w-48 bg-muted rounded" />
            <div className="h-64 bg-muted rounded-lg" />
            <div className="h-96 bg-muted rounded-lg" />
          </div>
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

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Back Link */}
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回列表
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card>
              <div className={cn('h-2 bg-gradient-to-r', gradientClass)} />
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className={cn('w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl shadow-lg', gradientClass)}>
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

            {/* README */}
            <Card>
              <CardHeader>
                <CardTitle>详细说明</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {skill.readme || `# ${skill.name}\n\n${skill.description}\n\n## 功能特点\n\n- 功能 1\n- 功能 2\n- 功能 3\n\n## 快速开始\n\n\`\`\`bash\nnpm install @skills/${skill.name}\n\`\`\`\n\n\`\`\`typescript\nimport { useSkill } from '@skills/${skill.name}';\n\nconst skill = useSkill();\n\`\`\`\n                  `}
                  </ReactMarkdown>
                </div>
              </CardContent>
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

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full gap-2">
                  <Download className="w-4 h-4" />
                  安装
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Github className="w-4 h-4" />
                  源代码
                </Button>
                <Button variant="outline" className="w-full gap-2">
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
            <div className="grid md:grid-cols-3 gap-6">
              {relatedSkills.skills
                .filter(s => s.id !== skill.id)
                .slice(0, 3)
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

import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Zap, Shield, Code, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SkillCard } from '@/components/skills/SkillCard'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills, fetchCategories, fetchStats } from '@/api/skills'
import { formatNumber } from '@/lib/utils'

export function HomePage() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  const { data: popularSkills } = useQuery({
    queryKey: ['skills', 'popular'],
    queryFn: () => fetchSkills({ sort: 'installs', order: 'desc', limit: 6 }),
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1 text-sm animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              全新版本 2.0 发布
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              发现和管理你的
              <span className="gradient-text"> AI Skills</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
              探索 {stats?.total || 85}+ 高质量 AI Skills，提升开发效率
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link to="/skills">
                <Button size="lg" className="gap-2">
                  开始探索
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg">
                  免费注册
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {[
              { label: 'Skills 数量', value: stats?.total || 85, icon: Zap },
              { label: '分类数量', value: stats?.categories || 9, icon: Code },
              { label: '活跃开发者', value: stats?.developers || 24, icon: TrendingUp },
              { label: '本周新增', value: stats?.recent || 12, icon: Sparkles },
            ].map((stat) => (
              <Card key={stat.label} className="text-center animate-slide-up">
                <CardContent className="pt-6">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-3xl font-bold">{formatNumber(stat.value)}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">探索分类</h2>
            <p className="text-muted-foreground">按功能域浏览你需要的 Skills</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories?.map((cat) => (
              <Link
                key={cat.id}
                to={`/skills?category=${cat.id}`}
                className="group"
              >
                <Card className={`h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-gradient-to-br ${cat.color} text-white border-0`}>
                  <CardContent className="p-6">
                    <div className="text-4xl mb-3">{cat.icon}</div>
                    <h3 className="font-semibold text-lg mb-1">{cat.name}</h3>
                    <p className="text-sm opacity-80 mb-2">{cat.description}</p>
                    <div className="text-sm font-medium">{cat.count} 个 Skills</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skills Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">热门 Skills</h2>
              <p className="text-muted-foreground">最受欢迎的功能推荐</p>
            </div>
            <Link to="/skills">
              <Button variant="outline" className="gap-2">
                查看全部
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularSkills?.skills?.map((skill) => (
              <div key={skill.id} className="animate-slide-up">
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">为什么选择我们</h2>
            <p className="text-muted-foreground">强大的功能，卓越的体验</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Sparkles,
                title: '智能推荐',
                description: '基于使用习惯和偏好，智能推荐最适合你的 Skills',
              },
              {
                icon: Shield,
                title: '安全可靠',
                description: '所有 Skills 经过安全扫描，确保代码安全无虞',
              },
              {
                icon: Zap,
                title: '快速集成',
                description: '一键安装，快速集成到你的项目中',
              },
            ].map((feature) => (
              <Card key={feature.title} className="text-center animate-slide-up">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                加入我们，开始探索和使用高质量的 AI Skills，让你的开发工作更加高效
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="lg" variant="secondary" className="gap-2">
                    立即注册
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/skills">
                  <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    先看看再说
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Zap, Shield, Code, TrendingUp, Rocket, Search, ChevronDown } from 'lucide-react'
import { cn, formatNumber } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { InputWithIcon } from '@/components/ui/input'
import { SkillCard } from '@/components/skills/SkillCard'
import { useQuery } from '@tanstack/react-query'
import { fetchSkills, fetchCategories, fetchStats } from '@/api/skills'

/**
 * 首页 - Design System v2.0
 * 
 * 布局:
 * 1. Hero Section - 品牌展示 + 智能搜索
 * 2. Stats Section - 数据统计
 * 3. Categories Section - 分类导航
 * 4. Popular Section - 热门 Skills
 * 5. Features Section - 产品特色
 * 6. CTA Section - 行动号召
 */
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
      {/* Hero Section - Design System v2.0 */}
      <section className="relative overflow-hidden">
        {/* 渐变背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
        
        {/* 装饰性光斑 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* 左侧光斑 */}
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
          {/* 右侧光斑 */}
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          {/* 中间光斑 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          
          {/* 网格背景 */}
          <div className="absolute inset-0 grid-bg opacity-[0.02] dark:opacity-[0.03]" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          {/* Hero 内容 */}
          <div className="max-w-4xl mx-auto text-center pt-20 pb-16 md:pt-28 md:pb-24">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-medium rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border border-primary/20 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>全新版本 2.0 发布</span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up leading-tight">
              <span className="text-foreground">发现和管理你的</span>
              <br />
              <span className="gradient-text-brand">AI Skills</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              探索 {stats?.total || 85}+ 高质量 AI Skills，提升开发效率
            </p>
            
            {/* 智能搜索栏 */}
            <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="relative group">
                <InputWithIcon
                  type="text"
                  placeholder="搜索 Skills..."
                  icon={<Search className="w-5 h-5" />}
                  iconPosition="left"
                  iconClassName="group-focus-within:text-primary transition-colors"
                  className="h-14 pl-12 pr-32 text-base bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-primary/20 focus:border-primary focus:ring-primary/30 shadow-lg hover:shadow-xl transition-shadow"
                />
                <Button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6">
                  搜索
                </Button>
              </div>
              
              {/* 热门标签 */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                <span className="text-sm text-muted-foreground">热门:</span>
                {['React', 'Python', 'DevOps', 'API'].map((tag) => (
                  <Link
                    key={tag}
                    to={`/skills?search=${tag}`}
                    className="px-3 py-1 text-sm rounded-full bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <Link to="/skills">
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  开始探索
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg">
                  免费注册
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards - Design System v2.0 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto pb-16">
            {[
              { label: 'Skills 数量', value: stats?.total || 85, icon: Zap, color: 'from-primary to-purple-500' },
              { label: '分类数量', value: stats?.categories || 9, icon: Code, color: 'from-purple-500 to-pink-500' },
              { label: '活跃开发者', value: stats?.developers || 24, icon: TrendingUp, color: 'from-pink-500 to-rose-500' },
              { label: '本周新增', value: stats?.recent || 12, icon: Sparkles, color: 'from-cyan-500 to-blue-500' },
            ].map((stat, index) => (
              <div 
                key={stat.label} 
                className={cn(
                  'text-center p-5 md:p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-white/20 shadow-lg',
                  'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                  'animate-fade-in-up'
                )}
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <div className={cn(
                  'w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br flex items-center justify-center',
                  stat.color
                )}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  {formatNumber(stat.value)}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* 滚动指示器 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </section>

      {/* Categories Section - Design System v2.0 */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">探索分类</h2>
            <p className="text-muted-foreground text-lg">按功能域浏览你需要的 Skills</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories?.map((cat) => (
              <Link
                key={cat.id}
                to={`/skills?category=${cat.id}`}
                className="group"
              >
                <div 
                  className={cn(
                    'h-full p-5 md:p-6 rounded-2xl',
                    'bg-gradient-to-br text-white border-0',
                    'transition-all duration-300',
                    'group-hover:-translate-y-2 group-hover:shadow-2xl',
                    'relative overflow-hidden'
                  )}
                  style={{
                    background: `linear-gradient(135deg, ${getCategoryGradient(cat.id)})`
                  }}
                >
                  {/* 装饰性背景 */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <div className="text-3xl md:text-4xl mb-3">{cat.icon}</div>
                    <h3 className="font-semibold text-base md:text-lg mb-1">{cat.name}</h3>
                    <p className="text-sm opacity-80 mb-2 line-clamp-2">{cat.description}</p>
                    <div className="text-sm font-medium bg-white/20 inline-block px-2 py-0.5 rounded-full">
                      {cat.count} 个 Skills
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skills Section - Design System v2.0 */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">热门 Skills</h2>
              <p className="text-muted-foreground text-lg">最受欢迎的功能推荐</p>
            </div>
            <Link 
              to="/skills"
              className="hidden sm:flex"
            >
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                查看全部
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularSkills?.skills?.map((skill, index) => (
              <div 
                key={skill.id} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8 sm:hidden">
            <Link to="/skills">
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                查看全部
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Design System v2.0 */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">为什么选择我们</h2>
            <p className="text-muted-foreground text-lg">强大的功能，卓越的体验</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Sparkles,
                title: '智能推荐',
                description: '基于使用习惯和偏好，智能推荐最适合你的 Skills',
                gradient: 'from-primary/20 to-purple-500/20',
                iconBg: 'bg-gradient-to-br from-primary to-purple-500',
              },
              {
                icon: Shield,
                title: '安全可靠',
                description: '所有 Skills 经过安全扫描，确保代码安全无虞',
                gradient: 'from-emerald-500/20 to-teal-500/20',
                iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
              },
              {
                icon: Rocket,
                title: '快速集成',
                description: '一键安装，快速集成到你的项目中',
                gradient: 'from-orange-500/20 to-amber-500/20',
                iconBg: 'bg-gradient-to-br from-orange-500 to-amber-500',
              },
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className={cn(
                  'text-center p-8 rounded-2xl bg-gradient-to-br',
                  feature.gradient,
                  'border border-border/50',
                  'transition-all duration-300',
                  'hover:-translate-y-1 hover:shadow-xl',
                  'animate-fade-in-up'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={cn(
                  'w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center',
                  feature.iconBg,
                  'shadow-lg'
                )}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Design System v2.0 */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            {/* 渐变背景 */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500" />
            
            {/* 装饰光斑 */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            </div>
            
            {/* 内容 */}
            <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center text-white">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                准备好开始了吗？
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                加入我们，开始探索和使用高质量的 AI Skills，让你的开发工作更加高效
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-white/90 shadow-xl"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    立即注册
                  </Button>
                </Link>
                <Link to="/skills">
                  <Button 
                    size="lg" 
                    variant="glass"
                    className="text-white border-white/30 hover:bg-white/10"
                  >
                    先看看再说
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// 获取分类渐变色
function getCategoryGradient(categoryId: string): string {
  const gradients: Record<string, string> = {
    'ai-ml': '#3b82f6, #06b6d4',
    'devops': '#10b981, #14b8a6',
    'frontend': '#8b5cf6, #ec4899',
    'backend': '#f97316, #f59e0b',
    'productivity': '#eab308, #f97316',
    'architecture': '#6366f1, #8b5cf6',
    'database': '#14b8a6, #06b6d4',
    'security': '#ef4444, #f472b6',
    'testing': '#22c55e, #10b981',
  }
  return gradients[categoryId] || '#6366f1, #8b5cf6'
}

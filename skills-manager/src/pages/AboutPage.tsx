import { Link } from 'react-router-dom'
import { Zap, Github, Mail, Heart, Code, Users, Globe, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * 关于页 - Design System v3.0
 * 
 * 布局:
 * 1. Hero Section - 品牌展示
 * 2. Features Section - 核心特性
 * 3. Team Section - 核心团队
 * 4. Contact Section - 联系我们
 * 5. CTA Section - 行动号召
 */
const features = [
  {
    icon: Code,
    title: '海量 Skills',
    description: '汇集 85+ 高质量 AI Skills，覆盖各个领域',
    gradient: 'from-primary/20 to-purple-500/20',
    iconBg: 'bg-gradient-to-br from-primary to-purple-500',
  },
  {
    icon: Users,
    title: '社区驱动',
    description: '开源社区共建，持续更新迭代',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
  },
  {
    icon: Globe,
    title: '易于使用',
    description: '简单易懂的文档，快速上手',
    gradient: 'from-orange-500/20 to-amber-500/20',
    iconBg: 'bg-gradient-to-br from-orange-500 to-amber-500',
  },
]

const team = [
  { name: '张三', role: '创始人 & 开发者', avatar: '👨‍💻' },
  { name: '李四', role: '产品经理', avatar: '👩‍💼' },
  { name: '王五', role: 'UI 设计师', avatar: '👨‍🎨' },
]

export function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
      
      {/* 装饰光斑 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative py-8">
        {/* Hero - Design System v3.0 */}
        <section className="text-center mb-20 animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-xl">
            <Zap className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            关于 <span className="gradient-text-brand">SkillsManager</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们致力于打造最优秀的 AI Skills 管理平台，帮助开发者更高效地使用 AI 能力
          </p>
        </section>

        {/* Features - Design System v3.0 */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            核心特性
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className={cn(
                  'text-center p-8 rounded-2xl bg-gradient-to-br border border-border/50',
                  feature.gradient,
                  'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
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
        </section>

        {/* Team - Design System v3.0 */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            核心团队
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div 
                key={member.name}
                className={cn(
                  'text-center p-8 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50',
                  'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                  'animate-fade-in-up'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-4xl">
                  {member.avatar}
                </div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact - Design System v3.0 */}
        <section className="mb-20">
          <div className={cn(
            'text-center p-12 rounded-3xl bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5',
            'border border-border/50',
            'animate-fade-in-up'
          )}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span>联系我们</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">有问题或建议？</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              期待与你的交流，欢迎通过以下方式联系我们
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </Button>
              </a>
              <a href="mailto:contact@example.com">
                <Button variant="outline" className="gap-2">
                  <Mail className="w-4 h-4" />
                  发送邮件
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* CTA - Design System v3.0 */}
        <section className="text-center animate-fade-in-up">
          <p className="text-muted-foreground mb-6">
            用 <Heart className="w-4 h-4 inline text-red-500 fill-red-500" /> 打造
          </p>
          <Link to="/skills">
            <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
              开始探索 Skills
            </Button>
          </Link>
        </section>
      </div>
    </div>
  )
}

export default AboutPage

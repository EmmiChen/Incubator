import { Link } from 'react-router-dom'
import { Zap, Github, Mail, Heart, Code, Users, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: Code,
    title: '海量 Skills',
    description: '汇集 85+ 高质量 AI Skills，覆盖各个领域',
  },
  {
    icon: Users,
    title: '社区驱动',
    description: '开源社区共建，持续更新迭代',
  },
  {
    icon: Globe,
    title: '易于使用',
    description: '简单易懂的文档，快速上手',
  },
]

const team = [
  { name: '张三', role: '创始人 & 开发者', avatar: '👨‍💻' },
  { name: '李四', role: '产品经理', avatar: '👩‍💼' },
  { name: '王五', role: 'UI 设计师', avatar: '👨‍🎨' },
]

export function AboutPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <section className="text-center mb-16">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Zap className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">关于 SkillsManager</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们致力于打造最优秀的 AI Skills 管理平台，帮助开发者更高效地使用 AI 能力
          </p>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">核心特性</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardContent className="p-6">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">核心团队</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center text-4xl">
                    {member.avatar}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="text-center">
          <Card className="max-w-2xl mx-auto bg-muted/50 border-dashed">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">联系我们</h2>
              <p className="text-muted-foreground mb-6">
                有任何问题或建议？欢迎联系我们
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
            </CardContent>
          </Card>
        </section>

        {/* Footer CTA */}
        <section className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            用 <Heart className="w-4 h-4 inline text-red-500 fill-red-500" /> 打造
          </p>
          <Link to="/skills">
            <Button size="lg">
              开始探索 Skills
            </Button>
          </Link>
        </section>
      </div>
    </div>
  )
}

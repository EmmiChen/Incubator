import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { id: 'cat-ai-ml' },
      update: {},
      create: {
        id: 'cat-ai-ml',
        name: 'AI/ML',
        icon: '🤖',
        description: '人工智能与机器学习',
        color: 'from-blue-500 to-cyan-500',
      },
    }),
    prisma.category.upsert({
      where: { id: 'cat-devops' },
      update: {},
      create: {
        id: 'cat-devops',
        name: 'DevOps',
        icon: '🚀',
        description: '开发运维与自动化',
        color: 'from-green-500 to-emerald-500',
      },
    }),
    prisma.category.upsert({
      where: { id: 'cat-frontend' },
      update: {},
      create: {
        id: 'cat-frontend',
        name: 'Frontend',
        icon: '🎨',
        description: '前端开发框架',
        color: 'from-purple-500 to-pink-500',
      },
    }),
    prisma.category.upsert({
      where: { id: 'cat-backend' },
      update: {},
      create: {
        id: 'cat-backend',
        name: 'Backend',
        icon: '⚙️',
        description: '后端开发服务',
        color: 'from-orange-500 to-amber-500',
      },
    }),
    prisma.category.upsert({
      where: { id: 'cat-productivity' },
      update: {},
      create: {
        id: 'cat-productivity',
        name: 'Productivity',
        icon: '⚡',
        description: '效率工具与工作流',
        color: 'from-yellow-500 to-orange-500',
      },
    }),
  ])

  // Create skills
  const skills = [
    {
      name: 'code-review-assistant',
      description: '智能代码审查助手，自动检测代码质量问题、安全漏洞和最佳实践违规',
      categoryId: 'cat-productivity',
      author: 'CodeBuddy',
      version: '1.0.0',
      installs: 15420,
      rating: 4.9,
      tags: ['code-review', 'quality', 'security'],
    },
    {
      name: 'ai-ml-agent',
      description: '机器学习工作流自动化，支持模型训练、评估和部署全流程',
      categoryId: 'cat-ai-ml',
      author: 'AI Labs',
      version: '2.1.0',
      installs: 12350,
      rating: 4.8,
      tags: ['machine-learning', 'automation', 'mlops'],
    },
    {
      name: 'devops-agent',
      description: 'DevOps 自动化引擎，集成 CI/CD、监控和日志分析',
      categoryId: 'cat-devops',
      author: 'DevOps Team',
      version: '1.5.0',
      installs: 11200,
      rating: 4.7,
      tags: ['ci-cd', 'monitoring', 'automation'],
    },
    {
      name: 'frontend-agent',
      description: '前端开发助手，支持 React、Vue、Angular 等框架',
      categoryId: 'cat-frontend',
      author: 'Frontend Guild',
      version: '3.0.0',
      installs: 18900,
      rating: 4.9,
      tags: ['react', 'vue', 'ui', 'components'],
    },
    {
      name: 'backend-agent',
      description: '后端服务开发助手，专注 API 设计和微服务架构',
      categoryId: 'cat-backend',
      author: 'Backend Masters',
      version: '2.5.0',
      installs: 9800,
      rating: 4.6,
      tags: ['api', 'microservices', 'nodejs', 'python'],
    },
  ]

  for (const skillData of skills) {
    const { tags, ...data } = skillData
    const skill = await prisma.skill.upsert({
      where: { name: skillData.name },
      update: {},
      create: data,
    })

    // Create tags
    for (const tagName of tags) {
      const tag = await prisma.tag.upsert({
        where: { name: tagName },
        update: {},
        create: { name: tagName },
      })

      await prisma.skill.update({
        where: { id: skill.id },
        data: { tags: { connect: { id: tag.id } } },
      })
    }
  }

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10)
  await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
      password: hashedPassword,
      role: 'USER',
    },
  })

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

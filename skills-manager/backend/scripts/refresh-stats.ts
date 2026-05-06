/**
 * Refresh Skills Statistics Script
 * 刷新 skills 的下载次数和评分，使其更真实
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// 根据技能类型设置不同的下载量基数
const CATEGORY_BASELINE: Record<string, { min: number; max: number; weight: number }> = {
  'cat-ai-ml': { min: 5000, max: 25000, weight: 1.5 },        // AI/ML 热门
  'cat-devops': { min: 3000, max: 20000, weight: 1.2 },       // DevOps 热门
  'cat-frontend': { min: 2000, max: 18000, weight: 1.3 },      // 前端热门
  'cat-backend': { min: 2000, max: 15000, weight: 1.1 },       // 后端稳定
  'cat-productivity': { min: 1000, max: 12000, weight: 1.0 },  // 效率工具
}

// 生成符合正态分布的随机数
function randomNormal(mean: number, stdDev: number): number {
  const u1 = Math.random()
  const u2 = Math.random()
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  return Math.max(0, Math.round(mean + z * stdDev))
}

// 生成真实下载量
function generateInstalls(categoryId: string): number {
  const baseline = CATEGORY_BASELINE[categoryId] || { min: 500, max: 5000, weight: 1.0 }
  const range = baseline.max - baseline.min
  const baseInstalls = baseline.min + Math.random() * range
  const installs = Math.round(baseInstalls * baseline.weight)
  return Math.min(installs, 50000) // 上限 5万
}

// 生成真实评分 (1-5 分)
function generateRating(): number {
  // 大多数评分在 3.5-5.0 之间，符合真实情况
  const base = 3.5 + Math.random() * 1.5
  const rating = Math.round(base * 10) / 10
  return Math.min(5.0, Math.max(1.0, rating))
}

async function refreshStats() {
  console.log('🔄 Refreshing skills statistics...\n')

  const skills = await prisma.skill.findMany({
    select: { id: true, categoryId: true, name: true }
  })

  console.log(`Found ${skills.length} skills to update\n`)

  let updated = 0

  for (const skill of skills) {
    const installs = generateInstalls(skill.categoryId)
    const rating = generateRating()

    await prisma.skill.update({
      where: { id: skill.id },
      data: {
        installs,
        rating,
      }
    })

    updated++
    process.stdout.write('.')
  }

  console.log('\n\n✅ Update completed!')
  console.log(`Updated: ${updated} skills`)

  // 显示统计摘要
  const stats = await prisma.skill.groupBy({
    by: ['categoryId'],
    _count: true,
    _avg: { installs: true, rating: true },
    _sum: { installs: true }
  })

  console.log('\n📊 Statistics by Category:')
  console.log('─'.repeat(60))
  
  const categoryNames: Record<string, string> = {
    'cat-ai-ml': '🤖 AI/ML',
    'cat-devops': '🚀 DevOps',
    'cat-frontend': '🎨 Frontend',
    'cat-backend': '⚙️ Backend',
    'cat-productivity': '⚡ Productivity',
  }

  for (const s of stats) {
    const name = categoryNames[s.categoryId] || s.categoryId
    const avgRating = s._avg.rating ? (s._avg.rating as number).toFixed(2) : 'N/A'
    const totalInstalls = s._sum.installs || 0
    console.log(`${name.padEnd(15)} Count: ${String(s._count).padStart(3)} | Avg Rating: ${avgRating} | Total Installs: ${totalInstalls.toLocaleString()}`)
  }

  // 显示 Top 10
  const topSkills = await prisma.skill.findMany({
    orderBy: { installs: 'desc' },
    take: 10,
    select: { name: true, installs: true, rating: true }
  })

  console.log('\n🏆 Top 10 Skills by Installs:')
  console.log('─'.repeat(60))
  topSkills.forEach((skill, i) => {
    console.log(`${(i + 1).toString().padStart(2)}. ${skill.name.padEnd(30)} ${skill.installs.toLocaleString().padStart(8)} installs  ⭐${skill.rating}`)
  })
}

refreshStats()
  .catch(console.error)
  .finally(() => prisma.$disconnect())

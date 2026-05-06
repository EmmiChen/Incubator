/**
 * Reset Skills Statistics Script
 * 将所有 skills 的下载量和评分重置为 0
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function resetStats() {
  console.log('Resetting all skills statistics to 0...\n')
  
  const result = await prisma.skill.updateMany({
    data: {
      installs: 0,
      rating: 0
    }
  })
  
  console.log(`✅ Updated ${result.count} skills`)
  console.log('All installs and ratings are now 0')
}

resetStats()
  .catch(console.error)
  .finally(() => {
    prisma.$disconnect()
    process.exit(0)
  })

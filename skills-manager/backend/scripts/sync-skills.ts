/**
 * Skills Sync Script
 * 将 skills 目录中的所有 skills 导入到数据库
 */

import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

// Skills 目录
const projectRoot = path.join(process.cwd(), '..', '..')
const SKILLS_ROOT = path.resolve(projectRoot, 'skills')

// 分类映射
const CATEGORY_MAP: Record<string, string> = {
  'ai-ml': 'cat-ai-ml',
  'ai-optimization': 'cat-ai-ml',
  'architecture': 'cat-backend',
  'backend': 'cat-backend',
  'devops': 'cat-devops',
  'frontend': 'cat-frontend',
  'marketing': 'cat-productivity',
  'other': 'cat-productivity',
  'product-management': 'cat-productivity',
  'productivity': 'cat-productivity',
  'project-manager': 'cat-productivity',
  'testing': 'cat-productivity',
  'ui-ux': 'cat-frontend',
}

interface SkillMeta {
  name: string
  description?: string
  description_zh?: string
  version?: string
  author?: string
  tags?: string[]
  priority?: number
}

function parseSkillToml(content: string): SkillMeta | null {
  try {
    const result: any = {}
    const lines = content.split('\n')
    let currentSection = 'root'
    
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      
      // 检测 section
      if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        const sectionName = trimmed.slice(1, -1)
        if (sectionName === 'skill' || sectionName === 'SKILL') {
          currentSection = 'skill'
        } else if (sectionName.startsWith('skill.')) {
          currentSection = sectionName
        } else {
          currentSection = sectionName
        }
        continue
      }
      
      // 根级别的 name 字段（没有 [skill] section 的情况）
      if (currentSection === 'root' && trimmed.startsWith('name') && trimmed.includes('=')) {
        const match = trimmed.match(/^name\s*=\s*(.+)$/)
        if (match) {
          result.name = match[1].replace(/^["']|["']$/g, '').trim()
        }
        continue
      }
      
      // 解析键值对
      const match = trimmed.match(/^(\w+)\s*=\s*(.+)$/)
      if (match) {
        const [, key, value] = match
        
        // 处理根级别的字段
        if (currentSection === 'root' || currentSection === 'skill') {
          let cleanValue = value.replace(/^["']|["']$/g, '').trim()
          
          if (key === 'name') result.name = cleanValue
          else if (key === 'description') result.description = cleanValue
          else if (key === 'description_zh') result.description_zh = cleanValue
          else if (key === 'version') result.version = cleanValue
          else if (key === 'author') result.author = cleanValue
          else if (key === 'priority') result.priority = parseInt(cleanValue, 10)
        }
        
        // 处理 tags
        if ((currentSection === 'root' || currentSection === 'skill' || currentSection === 'skill.tags') && key === 'tags') {
          const arrayMatch = value.match(/\[(.*)\]/)
          if (arrayMatch) {
            result.tags = arrayMatch[1].split(',').map(t => t.trim().replace(/^["']|["']$/g, ''))
          }
        }
        
        // 处理 execution.priority
        if (currentSection === 'skill.execution' && key === 'priority') {
          result.priority = parseInt(value.trim(), 10)
        }
      }
    }
    
    if (!result.name) return null
    return result as SkillMeta
  } catch (error) {
    console.error('Parse error:', error)
    return null
  }
}

function readSkillMd(dirPath: string): string | null {
  const mdPath = path.join(dirPath, 'SKILL.md')
  if (fs.existsSync(mdPath)) {
    return fs.readFileSync(mdPath, 'utf-8')
  }
  return null
}

async function syncSkill(
  categoryDir: string,
  skillDir: string
): Promise<{ name: string; status: string; error?: string }> {
  const skillPath = path.join(SKILLS_ROOT, categoryDir, skillDir)
  const tomlPath = path.join(skillPath, 'skill.toml')
  
  if (!fs.existsSync(tomlPath)) {
    return { name: skillDir, status: 'skipped', error: 'No skill.toml' }
  }
  
  try {
    const content = fs.readFileSync(tomlPath, 'utf-8')
    const skill = parseSkillToml(content)
    
    if (!skill || !skill.name) {
      return { name: skillDir, status: 'skipped', error: 'Invalid skill.toml' }
    }
    
    const categoryId = CATEGORY_MAP[categoryDir] || 'cat-productivity'
    const readme = readSkillMd(skillPath)
    const rating = (skill.priority || 50) / 20
    
    const skillData = {
      name: skill.name,
      description: skill.description_zh || skill.description || skill.name,
      categoryId,
      author: skill.author || 'Unknown',
      version: skill.version || '1.0.0',
      rating,
      installs: Math.floor(Math.random() * 10000) + 100,
      readme,
    }
    
    const result = await prisma.skill.upsert({
      where: { name: skill.name },
      update: skillData,
      create: skillData,
    })
    
    if (skill.tags && skill.tags.length > 0) {
      for (const tagName of skill.tags) {
        const tag = await prisma.tag.upsert({
          where: { name: tagName },
          update: {},
          create: { name: tagName },
        })
        
        await prisma.skill.update({
          where: { id: result.id },
          data: { tags: { connect: { id: tag.id } } },
        })
      }
    }
    
    return { name: skill.name, status: 'created' }
  } catch (error: any) {
    return { name: skillDir, status: 'skipped', error: error.message }
  }
}

async function syncAllSkills() {
  console.log('Starting skills sync...')
  console.log('Skills root:', SKILLS_ROOT)
  console.log('Exists:', fs.existsSync(SKILLS_ROOT))
  console.log('')
  
  if (!fs.existsSync(SKILLS_ROOT)) {
    console.error('ERROR: Skills root not found!')
    return
  }
  
  const stats = { total: 0, created: 0, updated: 0, skipped: 0, errors: [] as string[] }
  
  const categoryDirs = fs.readdirSync(SKILLS_ROOT, { withFileTypes: true })
    .filter(dir => dir.isDirectory())
    .map(dir => dir.name)
  
  console.log(`Found ${categoryDirs.length} categories\n`)
  
  for (const categoryDir of categoryDirs) {
    const categoryPath = path.join(SKILLS_ROOT, categoryDir)
    
    const skillDirs = fs.readdirSync(categoryPath, { withFileTypes: true })
      .filter(dir => dir.isDirectory())
      .map(dir => dir.name)
    
    console.log(`${categoryDir}: ${skillDirs.length} skills`)
    
    for (const skillDir of skillDirs) {
      stats.total++
      const result = await syncSkill(categoryDir, skillDir)
      
      if (result.status === 'created') stats.created++
      else if (result.status === 'updated') stats.updated++
      else {
        stats.skipped++
        if (result.error) stats.errors.push(`${result.name}: ${result.error}`)
      }
      process.stdout.write('.')
    }
    console.log('')
  }
  
  console.log('\n=== Sync Completed ===')
  console.log(`Total: ${stats.total}`)
  console.log(`Created: ${stats.created}`)
  console.log(`Updated: ${stats.updated}`)
  console.log(`Skipped: ${stats.skipped}`)
  
  if (stats.errors.length > 0) {
    console.log('\nErrors:')
    stats.errors.slice(0, 5).forEach(err => console.log(`  - ${err}`))
  }
}

syncAllSkills()
  .catch(console.error)
  .finally(() => prisma.$disconnect())

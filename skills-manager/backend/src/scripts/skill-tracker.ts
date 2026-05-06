/**
 * Skill Tracker - 本地 AI Skill 调用记录器
 * 
 * 用于记录本地 AI Agent 调用 Skill 的事件到数据库
 * 
 * 使用方式:
 *   1. 直接调用 API 记录: node skill-tracker.js track --skillId xxx --skillName xxx
 *   2. 监听目录变化: node skill-tracker.js watch
 *   3. 作为 HTTP 服务: node skill-tracker.js server
 */

import { PrismaClient } from '@prisma/client'
import { program } from 'commander'
import chokidar from 'chokidar'
import { readFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { createServer } from 'http'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const prisma = new PrismaClient()

// 解析 .env 文件
function loadEnv() {
  const envPath = join(__dirname, '../.env')
  if (existsSync(envPath)) {
    const content = readFileSync(envPath, 'utf-8')
    content.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=')
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim()
      }
    })
  }
}

loadEnv()

/**
 * 记录 Skill 调用事件
 */
async function trackEvent(options) {
  const {
    skillId,
    skillName,
    agentId = null,
    duration = 0,
    success = true,
    errorMessage = null,
    taskType = 'unknown',
    inputTokens = 0,
    outputTokens = 0,
    userId = null
  } = options

  try {
    const event = await prisma.trackingEvent.create({
      data: {
        skillId,
        skillName: skillName || skillId,
        userId,
        agentId,
        duration,
        success,
        errorMessage,
        taskType,
        inputTokens,
        outputTokens,
      }
    })
    console.log(`✅ Skill 调用已记录: ${skillName || skillId}`)
    console.log(`   Event ID: ${event.id}`)
    return event
  } catch (error) {
    console.error('❌ 记录失败:', error.message)
    throw error
  }
}

/**
 * 监听 .codebuddy 目录变化
 */
function watchSkillUsage() {
  const codebuddyPath = join(process.env.HOME || process.env.USERPROFILE, '.codebuddy')
  
  console.log(`👀 监听目录: ${codebuddyPath}`)
  console.log('   等待 Skill 调用...')
  
  const watcher = chokidar.watch([
    join(codebuddyPath, '**/*.toml'),
    join(codebuddyPath, '**/*.md'),
  ], {
    ignored: /(^|[\/\\])\../,
    persistent: true,
    ignoreInitial: true
  })

  let lastSkillFile = null
  let debounceTimer = null

  const parseSkillFile = (filePath) => {
    try {
      if (filePath.endsWith('.toml')) {
        const content = readFileSync(filePath, 'utf-8')
        // 简单的 TOML 解析，提取 skill 名称
        const nameMatch = content.match(/name\s*=\s*["']([^"']+)["']/)
        const idMatch = content.match(/id\s*=\s*["']([^"']+)["']/)
        
        return {
          skillId: idMatch ? idMatch[1] : filePath,
          skillName: nameMatch ? nameMatch[1] : filePath.split(/[\/\\]/).pop().replace('.toml', '')
        }
      }
      return null
    } catch (e) {
      return null
    }
  }

  watcher.on('change', (filePath) => {
    if (filePath.includes('skills') || filePath.includes('usage')) {
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(async () => {
        const skillInfo = parseSkillFile(filePath)
        if (skillInfo) {
          console.log(`\n🔔 检测到 Skill 文件变化: ${filePath}`)
          await trackEvent({
            skillId: skillInfo.skillId,
            skillName: skillInfo.skillName,
            taskType: 'file-tracked',
            duration: 0,
            success: true
          })
        }
      }, 1000)
    }
  })

  watcher.on('error', (error) => {
    console.error('❌ 监听错误:', error)
  })

  return watcher
}

/**
 * 启动 HTTP 服务器
 */
function startServer(port = 3456) {
  const server = createServer(async (req, res) => {
    // 设置 CORS
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    
    if (req.method === 'OPTIONS') {
      res.writeHead(200)
      res.end()
      return
    }

    // POST /api/v1/tracking/track - 记录 Skill 调用
    if (req.method === 'POST' && req.url === '/api/v1/tracking/track') {
      let body = ''
      req.on('data', chunk => body += chunk)
      req.on('end', async () => {
        try {
          const data = JSON.parse(body)
          const event = await trackEvent(data)
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ success: true, data: event }))
        } catch (error) {
          res.writeHead(500, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ success: false, error: error.message }))
        }
      })
      return
    }

    // GET /api/v1/tracking/stats - 获取统计
    if (req.method === 'GET' && req.url === '/api/v1/tracking/stats') {
      try {
        const stats = await prisma.trackingEvent.groupBy({
          by: ['skillId', 'skillName'],
          _count: { id: true },
          _avg: { duration: true }
        })
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ success: true, data: stats }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ success: false, error: error.message }))
      }
      return
    }

    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not Found' }))
  })

  server.listen(port, () => {
    console.log(`🚀 Skill Tracker HTTP Server 运行在 http://localhost:${port}`)
    console.log('')
    console.log('可用端点:')
    console.log('  POST /api/v1/tracking/track - 记录 Skill 调用')
    console.log('  GET  /api/v1/tracking/stats  - 获取调用统计')
    console.log('')
  })

  return server
}

/**
 * 主函数
 */
async function main() {
  program
    .name('skill-tracker')
    .description('本地 AI Skill 调用记录器')
    .version('1.0.0')

  program
    .command('track')
    .description('记录一次 Skill 调用')
    .requiredOption('-s, --skillId <id>', 'Skill ID')
    .option('-n, --skillName <name>', 'Skill 名称')
    .option('-a, --agentId <id>', 'Agent ID')
    .option('-d, --duration <ms>', '执行时长(ms)', parseInt)
    .option('--success', '是否成功', true)
    .option('--error <msg>', '错误信息')
    .option('-t, --taskType <type>', '任务类型')
    .option('--inputTokens <n>', '输入 Token 数', parseInt)
    .option('--outputTokens <n>', '输出 Token 数', parseInt)
    .action(async (options) => {
      await trackEvent(options)
      await prisma.$disconnect()
    })

  program
    .command('watch')
    .description('监听 .codebuddy 目录变化，自动记录 Skill 调用')
    .action(() => {
      const watcher = watchSkillUsage()
      
      // 处理退出
      process.on('SIGINT', async () => {
        console.log('\n👋 停止监听...')
        await watcher.close()
        await prisma.$disconnect()
        process.exit(0)
      })
    })

  program
    .command('server')
    .description('启动 HTTP API 服务器')
    .option('-p, --port <port>', '端口号', parseInt, 3456)
    .action((options) => {
      startServer(options.port)
    })

  program
    .command('list')
    .description('列出最近 20 条 Skill 调用记录')
    .option('-l, --limit <n>', '限制数量', parseInt, 20)
    .action(async (options) => {
      const events = await prisma.trackingEvent.findMany({
        orderBy: { createdAt: 'desc' },
        take: options.limit
      })
      
      console.log('\n📊 最近 Skill 调用记录:')
      console.log('-'.repeat(80))
      events.forEach((e, i) => {
        const time = new Date(e.createdAt).toLocaleString('zh-CN')
        const status = e.success ? '✅' : '❌'
        console.log(`${status} [${time}] ${e.skillName} (${e.taskType}) - ${e.duration}ms`)
      })
      console.log('-'.repeat(80))
      
      await prisma.$disconnect()
    })

  await program.parseAsync(process.argv)
}

main().catch(async (error) => {
  console.error('❌ 错误:', error)
  await prisma.$disconnect()
  process.exit(1)
})

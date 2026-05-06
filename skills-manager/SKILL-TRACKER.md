# Skill Tracker 使用指南

## 概述

Skill Tracker 是一个用于记录本地 AI Agent 调用 Skill 的工具，可以帮助你追踪在 AI 开发过程中使用了哪些 Skill。

## 功能特性

- ✅ 记录 Skill 调用事件到数据库
- ✅ HTTP API 服务器模式
- ✅ 目录监听模式（自动检测 .codebuddy 目录变化）
- ✅ 命令行快速记录
- ✅ 查看调用历史统计

## 安装

```bash
cd d:\AIProject\skills-manager\backend
npm install
```

## 使用方式

### 1. 命令行记录（推荐）

```bash
# 记录一次 Skill 调用
npm run track -- -s github -n "GitHub Helper" -t "code-review"

# 查看最近调用记录
npm run track:list

# 指定显示数量
npm run track:list -- --limit 50
```

### 2. HTTP API 服务器模式

```bash
# 启动服务器（默认端口 3456）
npm run track:server

# 指定端口
npm run track:server -- --port 8081
```

API 端点:
- `POST /api/v1/tracking/track` - 记录 Skill 调用
- `GET /api/v1/tracking/stats` - 获取统计

**调用示例:**
```bash
curl -X POST http://localhost:3456/api/v1/tracking/track \
  -H "Content-Type: application/json" \
  -d '{
    "skillId": "github",
    "skillName": "GitHub Helper",
    "taskType": "code-review",
    "duration": 1500,
    "success": true
  }'
```

### 3. 目录监听模式

```bash
npm run track:watch
```

自动监听 `.codebuddy` 目录中的 Skill 文件变化并记录。

## 集成到你的工作流

### 方式一：在脚本中调用

```javascript
// 在你的脚本中添加
async function callSkill(skillId, skillName) {
  const startTime = Date.now()
  
  try {
    // 执行 Skill 相关逻辑
    const result = await executeSkill(skillId)
    
    // 记录成功调用
    await fetch('http://localhost:3456/api/v1/tracking/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skillId,
        skillName,
        duration: Date.now() - startTime,
        success: true,
        taskType: 'script'
      })
    })
    
    return result
  } catch (error) {
    // 记录失败
    await fetch('http://localhost:3456/api/v1/tracking/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skillId,
        skillName,
        duration: Date.now() - startTime,
        success: false,
        errorMessage: error.message,
        taskType: 'script'
      })
    })
    throw error
  }
}
```

### 方式二：在 Agent 中集成

在你的 Agent 代码中添加 skill 调用钩子：

```javascript
// agent-hook.js
import { trackSkillUsage } from './skill-tracker.js'

export async function agentExecute(task, skills) {
  const startTime = Date.now()
  
  for (const skill of skills) {
    // 调用 skill 前
    await trackSkillUsage({
      skillId: skill.id,
      skillName: skill.name,
      agentId: 'my-agent',
      taskType: task.type,
      inputTokens: calculateTokens(task.input)
    })
    
    // 执行 skill
    const result = await skill.execute(task)
    
    // 调用 skill 后（记录输出）
    console.log(`✅ 使用 Skill: ${skill.name}`)
  }
}
```

## 数据库字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| id | String | 事件唯一 ID |
| skillId | String | Skill ID |
| skillName | String | Skill 名称 |
| userId | String? | 用户 ID（可选） |
| agentId | String? | Agent ID（可选） |
| duration | Int | 执行时长（毫秒） |
| success | Boolean | 是否成功 |
| errorMessage | String? | 错误信息 |
| taskType | String | 任务类型 |
| inputTokens | Int | 输入 Token 数 |
| outputTokens | Int | 输出 Token 数 |
| createdAt | DateTime | 创建时间 |

## 故障排除

### 问题：服务器无法启动

```bash
# 检查端口占用
netstat -ano | findstr :3456

# 检查 .env 文件
cat d:\AIProject\skills-manager\backend\.env
```

### 问题：记录失败

```bash
# 检查数据库连接
npx prisma studio
```

## 与 Tracking Page 集成

打开 http://localhost:5173/tracking 查看 Skill 使用统计。

---

**享受追踪你的 AI 开发旅程！🚀**

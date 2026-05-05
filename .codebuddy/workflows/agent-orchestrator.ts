/**
 * pm-agent 工作流编排系统
 * 
 * 负责调度 12 个专业 Agents 和 310+ Skills，
 * 实现企业级 Agent 协作工作流。
 */

import * as fs from 'fs'
import * as path from 'path'

// ============================================================
// 类型定义
// ============================================================

interface WorkflowConfig {
  name: string
  version: string
  description: string
  settings: WorkflowSettings
  stages: StageConfig[]
  result_aggregation: ResultAggregationConfig
  logging: LoggingConfig
}

interface WorkflowSettings {
  log_level: 'debug' | 'info' | 'warn' | 'error'
  log_format: 'structured' | 'simple'
  max_parallel_tasks: number
  task_timeout: number
  retry_count: number
  team_mode: boolean
}

interface StageConfig {
  id: string
  name: string
  description: string
  skip_conditions?: SkipCondition[]
  skills_chain: SkillCall[]
  parallel_execution: boolean
  depends_on?: string[]
  team?: TeamConfig
}

interface SkipCondition {
  type: string
  description: string
}

interface SkillCall {
  skill: string
  purpose: string
  agent?: string
  parallel?: boolean
  output?: string
  depends_on?: string[]
  required?: boolean
  coverage_target?: number
  check_items?: string[]
  targets?: Record<string, string | number>
}

interface TeamConfig {
  auto_create: boolean
  team_name_pattern: string
  members: Record<string, TeamMember>
}

interface TeamMember {
  agent: string
  count: number
  skills: string[]
}

interface ResultAggregationConfig {
  enabled: boolean
  collect: CollectSource[]
  output: OutputConfig
}

interface CollectSource {
  source: string
  files: string[]
}

interface OutputConfig {
  format: string
  filename: string
  include_attachments: boolean
}

interface LoggingConfig {
  enabled: boolean
  level: string
  format: string
  outputs: LogOutput[]
  template: string
  sensitive_fields: string[]
}

interface LogOutput {
  type: 'file' | 'console' | 'artifact'
  path?: string
  rotate?: string
  color?: boolean
  description?: string
}

// ============================================================
// 工作流引擎
// ============================================================

export class WorkflowEngine {
  private config: WorkflowConfig
  private logs: string[] = []
  private taskResults: Map<string, TaskResult> = new Map()
  private teamMembers: Map<string, TeamMember[]> = new Map()
  
  constructor(configPath: string) {
    this.config = this.loadConfig(configPath)
    this.init()
  }
  
  private loadConfig(configPath: string): WorkflowConfig {
    const content = fs.readFileSync(configPath, 'utf-8')
    // 简化的 YAML 解析，实际项目中应使用 yaml 库
    return JSON.parse(content)
  }
  
  private init(): void {
    this.log('info', 'SYSTEM', '工作流引擎初始化')
    this.log('info', 'SYSTEM', `加载配置: ${this.config.name} v${this.config.version}`)
  }
  
  // ============================================================
  // 日志系统
  // ============================================================
  
  private log(level: string, stage: string, message: string): void {
    const timestamp = new Date().toISOString()
    const logEntry = `[${timestamp}] [${level.toUpperCase()}] [${stage}] ${message}`
    this.logs.push(logEntry)
    
    if (this.config.logging.enabled) {
      console.log(logEntry)
    }
  }
  
  // ============================================================
  // Agent 注册
  // ============================================================
  
  async scanAgents(): Promise<AgentInfo[]> {
    this.log('info', 'STAGE-1', '开始扫描可用 Agents')
    
    const skillsRoot = path.join(process.cwd(), 'skills')
    const agents: AgentInfo[] = []
    
    // 扫描各领域目录
    const domains = fs.readdirSync(skillsRoot)
    
    for (const domain of domains) {
      const domainPath = path.join(skillsRoot, domain)
      if (!fs.statSync(domainPath).isDirectory()) continue
      
      // 检查是否有 Agent
      const agentFiles = fs.readdirSync(domainPath).filter(f => f.endsWith('-agent'))
      
      for (const agentFile of agentFiles) {
        const agentPath = path.join(domainPath, agentFile)
        const skillMd = path.join(agentPath, 'SKILL.md')
        
        if (fs.existsSync(skillMd)) {
          agents.push({
            name: agentFile,
            domain: domain,
            path: agentPath,
            status: 'idle'
          })
        }
      }
    }
    
    this.log('info', 'STAGE-1', `扫描完成: ${agents.length} 个 Agents 可用`)
    return agents
  }
  
  // ============================================================
  // 任务分发
  // ============================================================
  
  async dispatchTasks(tasks: Task[], agents: AgentInfo[]): Promise<DispatchResult[]> {
    this.log('info', 'STAGE-1', '开始任务分发')
    
    const results: DispatchResult[] = []
    
    for (const task of tasks) {
      // 智能路由：根据任务类型选择合适的 Agent
      const agent = this.selectAgent(task, agents)
      
      results.push({
        task: task,
        agent: agent,
        status: 'dispatched'
      })
      
      this.log('info', 'STAGE-1', `任务 ${task.id} → ${agent.name}`)
    }
    
    return results
  }
  
  private selectAgent(task: Task, agents: AgentInfo[]): AgentInfo {
    // 简单的路由逻辑，实际应该根据 skills_chain 配置进行更复杂的匹配
    const keywords = task.name.toLowerCase()
    
    if (keywords.includes('frontend') || keywords.includes('ui') || keywords.includes('页面')) {
      return agents.find(a => a.name.includes('frontend')) || agents[0]
    }
    if (keywords.includes('backend') || keywords.includes('api') || keywords.includes('后端')) {
      return agents.find(a => a.name.includes('backend')) || agents[1]
    }
    if (keywords.includes('test') || keywords.includes('测试')) {
      return agents.find(a => a.name.includes('qa')) || agents[2]
    }
    if (keywords.includes('architecture') || keywords.includes('架构')) {
      return agents.find(a => a.name.includes('architecture')) || agents[3]
    }
    
    return agents[0]
  }
  
  // ============================================================
  // 阶段执行
  // ============================================================
  
  async executeStage(stage: StageConfig): Promise<StageResult> {
    this.log('info', stage.id.toUpperCase(), `阶段 ${stage.name} 开始`)
    
    const result: StageResult = {
      stageId: stage.id,
      stageName: stage.name,
      status: 'running',
      skillsExecuted: [],
      outputs: {}
    }
    
    // 检查是否需要跳过
    if (this.shouldSkipStage(stage)) {
      this.log('info', stage.id.toUpperCase(), '阶段跳过（满足跳过条件）')
      result.status = 'skipped'
      return result
    }
    
    // 执行 Skills 链
    for (const skillCall of stage.skills_chain) {
      // 检查依赖
      if (skillCall.depends_on) {
        const depsMet = skillCall.depends_on.every(dep => 
          result.skillsExecuted.includes(dep)
        )
        if (!depsMet) {
          this.log('warn', stage.id.toUpperCase(), `技能 ${skillCall.skill} 依赖未满足，跳过`)
          continue
        }
      }
      
      // 执行技能
      const skillResult = await this.executeSkill(skillCall, stage)
      result.skillsExecuted.push(skillCall.skill)
      result.outputs[skillCall.skill] = skillResult
      
      this.log('info', stage.id.toUpperCase(), `✅ 技能 ${skillCall.skill} 执行完成`)
    }
    
    result.status = 'completed'
    this.log('info', stage.id.toUpperCase(), `✅ 阶段 ${stage.name} 完成`)
    
    return result
  }
  
  private shouldSkipStage(stage: StageConfig): boolean {
    if (!stage.skip_conditions) return false
    
    for (const condition of stage.skip_conditions) {
      if (condition.type === 'simple_change') {
        // 检测是否为简单修改
        // 实际应该分析需求内容
      }
    }
    
    return false
  }
  
  private async executeSkill(skillCall: SkillCall, stage: StageConfig): Promise<any> {
    this.log('debug', stage.id.toUpperCase(), `执行技能: ${skillCall.skill}`)
    
    // 模拟技能执行
    return {
      success: true,
      output: skillCall.output || `${skillCall.skill}-output`,
      timestamp: new Date().toISOString()
    }
  }
  
  // ============================================================
  // Team 管理
  // ============================================================
  
  async createTeam(teamName: string, members: TeamMember[]): Promise<Team> {
    this.log('info', 'TEAM', `创建 Team: ${teamName}`)
    
    const team: Team = {
      name: teamName,
      members: members.map((m, i) => ({
        id: `${teamName}-${i}`,
        agent: m.agent,
        skills: m.skills,
        status: 'idle'
      })),
      status: 'active'
    }
    
    this.teamMembers.set(teamName, team.members)
    
    for (const member of team.members) {
      this.log('info', 'TEAM', `  └─ ${member.id}: ${member.agent}`)
    }
    
    return team
  }
  
  async dispatchToTeam(team: Team, tasks: Task[]): Promise<void> {
    this.log('info', 'TEAM', `派发 ${tasks.length} 个任务到 Team ${team.name}`)
    
    for (const task of tasks) {
      // 分配任务到合适的 Team 成员
      const member = this.selectTeamMember(task, team)
      
      this.log('info', 'TEAM', `  → ${member.id}: ${task.id} - ${task.name}`)
      
      this.taskResults.set(task.id, {
        task: task,
        agent: member.agent,
        status: 'running',
        startTime: new Date().toISOString()
      })
      
      // 模拟任务执行
      await this.executeTask(task, member)
    }
  }
  
  private selectTeamMember(task: Task, team: Team): TeamMemberInfo {
    const availableMembers = team.members.filter(m => m.status === 'idle')
    
    // 简单的负载均衡
    const member = availableMembers[0] || team.members[0]
    member.status = 'busy'
    
    return member
  }
  
  private async executeTask(task: Task, member: TeamMemberInfo): Promise<void> {
    // 模拟任务执行
    await new Promise(resolve => setTimeout(resolve, 100))
    
    const result = this.taskResults.get(task.id)
    if (result) {
      result.status = 'completed'
      result.endTime = new Date().toISOString()
    }
    
    member.status = 'idle'
    this.log('info', 'TEAM', `  ✅ ${member.id}: ${task.id} 完成`)
  }
  
  // ============================================================
  // 结果聚合
  // ============================================================
  
  async aggregateResults(sources: CollectSource[]): Promise<AggregatedResult> {
    this.log('info', 'AGGREGATOR', '开始收集结果')
    
    const result: AggregatedResult = {
      timestamp: new Date().toISOString(),
      sources: {},
      summary: {
        totalTasks: 0,
        completedTasks: 0,
        failedTasks: 0
      }
    }
    
    for (const source of sources) {
      result.sources[source.source] = {
        files: source.files,
        status: 'collected'
      }
      
      this.log('info', 'AGGREGATOR', `  ├─ ${source.source}: ${source.files.length} 个文件`)
    }
    
    // 统计任务结果
    for (const [taskId, taskResult] of this.taskResults) {
      result.summary.totalTasks++
      if (taskResult.status === 'completed') {
        result.summary.completedTasks++
      } else if (taskResult.status === 'failed') {
        result.summary.failedTasks++
      }
    }
    
    this.log('info', 'AGGREGATOR', `  ├─ 任务统计: ${result.summary.completedTasks}/${result.summary.totalTasks} 完成`)
    this.log('info', 'AGGREGATOR', '✅ 结果聚合完成')
    
    return result
  }
  
  // ============================================================
  // 完整工作流执行
  // ============================================================
  
  async execute(requirement: string): Promise<WorkflowResult> {
    this.log('info', 'SYSTEM', '='.repeat(60))
    this.log('info', 'SYSTEM', `工作流开始: ${this.config.name}`)
    this.log('info', 'SYSTEM', `需求: ${requirement}`)
    this.log('info', 'SYSTEM', '='.repeat(60))
    
    const result: WorkflowResult = {
      workflow: this.config.name,
      startTime: new Date().toISOString(),
      stages: [],
      logs: this.logs
    }
    
    // 阶段一：需求理解
    const stage1 = this.config.stages.find(s => s.id === 'stage-1')
    if (stage1) {
      const stage1Result = await this.executeStage(stage1)
      result.stages.push(stage1Result)
    }
    
    // 阶段二：架构设计
    const stage2 = this.config.stages.find(s => s.id === 'stage-2')
    if (stage2) {
      const stage2Result = await this.executeStage(stage2)
      result.stages.push(stage2Result)
    }
    
    // 阶段三：开发执行
    const stage3 = this.config.stages.find(s => s.id === 'stage-3')
    if (stage3 && stage3.team) {
      // 创建 Team
      const team = await this.createTeam('dev-auto', Object.values(stage3.team.members))
      
      // 模拟任务
      const tasks: Task[] = [
        { id: 'T01', name: '用户管理 API', type: 'backend' },
        { id: 'T02', name: '用户管理页面', type: 'frontend' },
        { id: 'T03', name: '用户模块测试', type: 'qa' }
      ]
      
      await this.dispatchToTeam(team, tasks)
    }
    
    // 阶段四：测试与交付
    const stage4 = this.config.stages.find(s => s.id === 'stage-4')
    if (stage4) {
      const stage4Result = await this.executeStage(stage4)
      result.stages.push(stage4Result)
    }
    
    // 结果聚合
    if (this.config.result_aggregation.enabled) {
      result.aggregatedResult = await this.aggregateResults(this.config.result_aggregation.collect)
    }
    
    result.endTime = new Date().toISOString()
    
    this.log('info', 'SYSTEM', '='.repeat(60))
    this.log('info', 'SYSTEM', '✅ 工作流执行完成')
    this.log('info', 'SYSTEM', '='.repeat(60))
    
    return result
  }
  
  // ============================================================
  // 获取日志
  // ============================================================
  
  getLogs(): string[] {
    return this.logs
  }
  
  getLogArtifact(): string {
    return this.logs.join('\n')
  }
}

// ============================================================
// 类型补充
// ============================================================

interface AgentInfo {
  name: string
  domain: string
  path: string
  status: 'idle' | 'busy'
}

interface Task {
  id: string
  name: string
  type: string
}

interface TaskResult {
  task: Task
  agent: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  startTime?: string
  endTime?: string
  error?: string
}

interface StageResult {
  stageId: string
  stageName: string
  status: 'running' | 'completed' | 'skipped' | 'failed'
  skillsExecuted: string[]
  outputs: Record<string, any>
}

interface Team {
  name: string
  members: TeamMemberInfo[]
  status: 'active' | 'completed'
}

interface TeamMemberInfo {
  id: string
  agent: string
  skills: string[]
  status: 'idle' | 'busy'
}

interface DispatchResult {
  task: Task
  agent: AgentInfo
  status: string
}

interface AggregatedResult {
  timestamp: string
  sources: Record<string, any>
  summary: {
    totalTasks: number
    completedTasks: number
    failedTasks: number
  }
}

interface WorkflowResult {
  workflow: string
  startTime: string
  endTime?: string
  stages: StageResult[]
  aggregatedResult?: AggregatedResult
  logs: string[]
}

// ============================================================
// 使用示例
// ============================================================

/*
// 创建工作流引擎
const engine = new WorkflowEngine('./pm-workflow-v2.0.json')

// 扫描可用 Agents
const agents = await engine.scanAgents()
console.log(`发现 ${agents.length} 个 Agents`)

// 执行工作流
const result = await engine.execute('开发一个电商系统')

// 获取执行日志
const logs = engine.getLogs()
console.log(logs.join('\n'))
*/

export default WorkflowEngine

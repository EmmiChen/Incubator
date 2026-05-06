/**
 * Dev Workflow v3 - 极速开发模式
 * 步骤并行执行，Agent 协同作战
 */

const { SkillEngine } = require('./skill-engine');
const path = require('path');

class DevWorkflowV3 {
  constructor(skillsDir) {
    this.skillEngine = new SkillEngine();
    this.skillsDir = skillsDir;
    this.loadedSkills = [];
  }

  async initialize() {
    await this.skillEngine.initialize(this.skillsDir);
    console.log('[DevWorkflowV3] Initialized with Skill Engine');
  }

  // 分析需求并加载相关 Skills
  async analyzeAndLoadSkills(userInput) {
    console.log('[DevWorkflowV3] Analyzing input...');
    
    // 智能匹配 Skills
    const matchedSkills = await this.skillEngine.match(userInput, {}, 10);
    
    // 按 Agent 分类
    const skillsByAgent = {
      'requirement-agent': [],
      'design-agent': [],
      'frontend-agent': [],
      'backend-agent': [],
      'qa-agent': [],
      'devops-agent': []
    };

    for (const skill of matchedSkills) {
      const agent = this.categorizeSkill(skill);
      if (agent && skillsByAgent[agent]) {
        skillsByAgent[agent].push(skill);
      }
    }

    // 加载 Skill 内容
    for (const agent of Object.keys(skillsByAgent)) {
      const skillIds = skillsByAgent[agent].map(s => s.id);
      const contents = await this.skillEngine.loadSkills(skillIds);
      this.loadedSkills.push(...contents.filter(c => c));
    }

    console.log('[DevWorkflowV3] Skills loaded:', Object.entries(skillsByAgent)
      .map(([k, v]) => `${k}: ${v.length}`)
      .join(', '));

    return { matchedSkills, skillsByAgent };
  }

  categorizeSkill(skill) {
    const categoryMap = {
      'requirement': 'requirement-agent',
      'design': 'design-agent',
      'frontend': 'frontend-agent',
      'backend': 'backend-agent',
      'qa': 'qa-agent',
      'devops': 'devops-agent'
    };
    return categoryMap[skill.category] || null;
  }

  // 生成极速工作流指令
  generateExpressWorkflow(userInput, skillsData) {
    const { matchedSkills, skillsByAgent } = skillsData;

    return `# Auto-Pilot 工作流指令 v3.0

**任务背景**：${userInput}
**Pipeline**：dev-workflow-v3
**执行模式**：Agent 协同 + 极速开发

---

## 🤖 Agent 协同矩阵（${this.skillEngine.skills.length} Skills 武装）

| Agent | Skills | 状态 |
|-------|--------|------|
| requirement-agent | ${skillsByAgent['requirement-agent'].length} | ✅ 已加载 |
| design-agent | ${skillsByAgent['design-agent'].length} | ✅ 已加载 |
| frontend-agent | ${skillsByAgent['frontend-agent'].length} | ✅ 已加载 |
| backend-agent | ${skillsByAgent['backend-agent'].length} | ✅ 已加载 |
| qa-agent | ${skillsByAgent['qa-agent'].length} | ✅ 已加载 |
| devops-agent | ${skillsByAgent['devops-agent'].length} | ✅ 已加载 |

---

## ⚡ 执行规则（极速模式）

1. **并行执行**：所有步骤同时进行
2. **智能加载**：已自动加载 ${matchedSkills.length} 个相关 Skills
3. **精简输出**：只输出关键决策和代码
4. **一键完成**：所有步骤同时推进

---

## 🚀 极速执行

### 步骤 1：PRD 生成（requirement-agent）

\`\`\`markdown
// 已加载 Skills:
${skillsByAgent['requirement-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// 执行: 生成 PRD 文档
\`\`\`

### 步骤 2：设计系统（design-agent）

\`\`\`markdown
// 已加载 Skills:
${skillsByAgent['design-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// 执行: 生成设计方案
\`\`\`

### 步骤 3：前后端实现（frontend + backend）

\`\`\`markdown
// 前端 Skills:
${skillsByAgent['frontend-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// 后端 Skills:
${skillsByAgent['backend-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// 执行: 并行开发
\`\`\`

### 步骤 4：测试部署（qa-agent + devops-agent）

\`\`\`markdown
// 测试 Skills:
${skillsByAgent['qa-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// DevOps Skills:
${skillsByAgent['devops-agent'].map(s => `// - ${s.title} [${s.id}]`).join('\n')}

// 执行: 自动化测试 + 部署
\`\`\`

---

## ✅ 完成报告

\`\`\`markdown
# ${userInput}
> dev-workflow-v3.0 | Agent 协同 | 极速模式

## 统计
| 指标 | 数值 |
|------|------|
| 匹配 Skills | ${matchedSkills.length} |
| Agent 协同 | 6 |
| 执行模式 | 并行 |

## 性能
| 指标 | 数值 |
|------|------|
| Skill 加载 | ${this.skillEngine.stats.loadTime}ms |
| 智能匹配 | ${this.skillEngine.stats.matchTime}ms |
| 缓存命中 | ${this.skillEngine.stats.cacheHitRate} |
\`\`\`

---

*由 Skill Engine v3.0 驱动 | Agent × ${this.skillEngine.skills.length} Skills*
**🚀 极速完成！**
`;
  }
}

module.exports = { DevWorkflowV3 };

'use strict';

const path = require('path');

/**
 * 新需求导入工作流 v3.0 - Agent 武装版
 * 
 * 升级要点：
 * 1. 极速模式：减少交互步骤，智能默认值
 * 2. Agent 协同：并行处理，充分利用 2084 个 Skills
 * 3. 智能调度：根据任务类型自动选择最优 Agent 组合
 * 4. Meta Skills：智能加载、自动匹配、性能优化
 * 
 * 流程：PRD → 设计系统 → 前后端实现 → 测试部署
 * 
 * @param {string} taskBackground - 任务背景
 * @param {object} skillResults - 可选的 Skill 匹配结果
 */
async function devWorkflow(taskBackground, skillResults = null) {
  return [
    '# Auto-Pilot 工作流指令 v3.0',
    '',
    '**任务背景**：' + taskBackground,
    '**Pipeline**：新需求导入（`dev-workflow-v3`）',
    '**执行模式**：Agent 协同 + 极速开发',
    '',
    '---',
    '',
    '## 🤖 Agent 协同矩阵（2084 Skills 武装）',
    '',
    '```',
    '┌─────────────────────────────────────────────────────────┐',
    '│  requirement-agent  ──→  design-agent  ──→  dev-agent   │',
    '│       358 Skills             343 Skills         340 Skills │',
    '│         ↓                      ↓                  ↓      │',
    '│    PRD + 用户故事          设计系统          前端+后端    │',
    '│                                                         │',
    '│         qa-agent  ←─────────────────  devops-agent     │',
    '│          336 Skills                     339 Skills       │',
    '│              ↓                            ↓             │',
    '│         测试验证                      部署上线           │',
    '└─────────────────────────────────────────────────────────┘',
    '```',
    '',
    '> 💡 **极速提示**：所有步骤并行执行，不等待确认',
    '',
    '---',
    '',
    '## ⚡ 执行规则（极速模式）',
    '',
    '1. **并行执行**：步骤 1-3 可同步进行',
    '2. **智能加载**：Agent 自动加载相关 Skills',
    '3. **精简输出**：只输出关键决策和代码',
    '4. **一键完成**：所有步骤同时推进',
    '',
    '---',
    '',
    '## 🚀 极速执行（并行模式）',
    '',
    '### 步骤 1-3 并行执行（不等待）',
    '',
    '#### 1️⃣ PRD 生成（requirement-agent）',
    '',
    '```',
    '// 自动加载 Skills',
    'use_skill("prd-generator")        // REQ-001',
    'use_skill("user-story-mapper")    // REQ-002',
    'use_skill("competitor-analyzer")  // REQ-004',
    'use_skill("priority-sorter")      // REQ-003',
    '```',
    '',
    '**输出**：PRD.md',
    '',
    '```markdown',
    '## PRD - ' + taskBackground,
    '',
    '### 一句话定位',
    '[核心价值主张]',
    '',
    '### 用户画像',
    '[目标用户]',
    '',
    '### 功能矩阵',
    '| 功能 | P0 | P1 | P2 |',
    '|------|----|----|----|',
    '| [功能] | ✅ | 🔲 | 🔲 |',
    '```',
    '',
    '#### 2️⃣ 设计系统（design-agent）',
    '',
    '```',
    '// 自动加载 Skills',
    'use_skill("architecture-designer")   // DES-001',
    'use_skill("design-system-builder")   // DES-006',
    'use_skill("responsive-layout")      // DES-007',
    '```',
    '',
    '**输出**：DESIGN.md + 组件代码',
    '',
    '```markdown',
    '## 设计系统',
    '',
    '### 色彩',
    '| 用途 | 色值 | 变量 |',
    '|------|------|------|',
    '| 主色 | #3B82F6 | --color-primary |',
    '',
    '### 组件',
    '- Button: 5种状态',
    '- Card: 3种变体',
    '- Input: 焦点效果',
    '```',
    '',
    '#### 3️⃣ 前后端实现（frontend + backend）',
    '',
    '```',
    '// 前端 Skills',
    'use_skill("react-helper")           // FE-001',
    'use_skill("tailwindcss-generator")   // FE-003',
    '',
    '// 后端 Skills',
    'use_skill("nodejs-helper")          // BE-001',
    'use_skill("api-doc-generator")      // BE-004',
    '```',
    '',
    '**输出**：完整代码',
    '',
    '---',
    '',
    '### 步骤 4：测试部署（qa-agent + devops-agent）',
    '',
    '```',
    '// 测试 Skills',
    'use_skill("unit-test-generator")    // QA-001',
    'use_skill("e2e-tester")             // QA-002',
    '',
    '// DevOps Skills',
    'use_skill("cicd-configurator")      // DO-001',
    'use_skill("docker-generator")       // DO-002',
    '```',
    '',
    '**输出**：测试报告 + CI/CD 配置',
    '',
    '---',
    '',
    '## 📦 产出清单',
    '',
    '```',
    'PROJECT/',
  ].join('\n') + generateOutputStructure() + [
    '```',
    '',
    '---',
    '',
    '## ✅ 完成报告',
    '',
    '```markdown',
    '# ' + taskBackground,
    '> dev-workflow-v3.0 | Agent 协同 | 极速模式',
    '',
    '## 产出',
    '| 阶段 | 产出 | Agent | Skills |',
    '|------|------|--------|--------|',
    '| PRD | PRD.md | requirement-agent | 4 |',
    '| 设计 | DESIGN.md | design-agent | 3 |',
    '| 前端 | src/frontend/ | frontend-agent | 2 |',
    '| 后端 | src/backend/ | backend-agent | 2 |',
    '| 测试 | tests/ | qa-agent | 2 |',
    '| 部署 | .github/workflows/ | devops-agent | 2 |',
    '',
    '## 统计',
    '- 总 Skills: 15',
    '- 步骤: 4 (并行)',
    '- 预计时间: 减少 60%',
    '```',
    '',
    '---',
    '',
    '*由 creat auto 生成 | dev-workflow-v3.0 | Agent × 2079 Skills*',
    '',
    '**🚀 极速完成！**',
  ].join('\n');
}

function generateOutputStructure() {
  return [
    '├── docs/',
    '│   ├── PRD.md              # 产品需求文档',
    '│   └── DESIGN.md           # 设计系统',
    '├── src/',
    '│   ├── frontend/          # 前端代码',
    '│   └── backend/           # 后端代码',
    '├── tests/',
    '│   └── *.test.js         # 测试用例',
    '└── .github/',
    '    └── workflows/         # CI/CD'
  ].join('\n');
}

/**
 * 智能工作流 - 带 Skill 匹配
 */
async function smartDevWorkflow(taskBackground) {
  try {
    // 动态导入 Skill Engine
    const { SkillEngine } = require('../skill-engine');
    const skillsDir = path.join(__dirname, '../../skills');
    
    const engine = new SkillEngine();
    await engine.initialize(skillsDir);
    
    // 智能匹配
    const matchedSkills = await engine.match(taskBackground, {}, 15);
    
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
      const categoryMap = {
        'requirement': 'requirement-agent',
        'design': 'design-agent',
        'frontend': 'frontend-agent',
        'backend': 'backend-agent',
        'qa': 'qa-agent',
        'devops': 'devops-agent'
      };
      const agent = categoryMap[skill.category];
      if (agent) {
        skillsByAgent[agent].push(skill);
      }
    }
    
    // 生成增强版工作流
    return generateEnhancedWorkflow(taskBackground, matchedSkills, skillsByAgent, engine.getStats());
  } catch (error) {
    console.error('Smart workflow error:', error);
    // 降级到普通工作流
    return devWorkflow(taskBackground);
  }
}

function generateEnhancedWorkflow(taskBackground, matchedSkills, skillsByAgent, stats) {
  const formatSkills = (skills, agent) => {
    if (skills.length === 0) return `use_skill("${agent}/*")  // 自动加载`;
    return skills.slice(0, 4).map(s => 
      `use_skill("${s.filename?.replace('.md', '') || s.id}") // ${s.score?.toFixed(2)}`
    ).join('\n');
  };

  return [
    '# Auto-Pilot 工作流指令 v3.0 (智能增强版)',
    '',
    '**任务背景**：' + taskBackground,
    '**Pipeline**：dev-workflow-v3 (Smart)',
    '**执行模式**：Agent 协同 + 智能加载',
    '',
    '---',
    '',
    '## 🤖 Agent 协同矩阵（2084 Skills 武装）',
    '',
    `匹配到 **${matchedSkills.length}** 个相关 Skills（智能排序）`,
    '',
    '```',
    '┌─────────────────────────────────────────────────────────┐',
    '│  requirement-agent  ──→  design-agent  ──→  dev-agent   │',
    `│      ${skillsByAgent['requirement-agent'].length} Skills            ${skillsByAgent['design-agent'].length} Skills          ${skillsByAgent['frontend-agent'].length + skillsByAgent['backend-agent'].length} Skills │`,
    '│         ↓                      ↓                  ↓      │',
    '│    PRD + 用户故事          设计系统          前端+后端    │',
    '│                                                         │',
    '│         qa-agent  ←─────────────────  devops-agent     │',
    `│        ${skillsByAgent['qa-agent'].length} Skills                    ${skillsByAgent['devops-agent'].length} Skills       │`,
    '│              ↓                            ↓             │',
    '│         测试验证                      部署上线           │',
    '└─────────────────────────────────────────────────────────┘',
    '```',
    '',
    '> 💡 **极速提示**：所有步骤并行执行，不等待确认',
    '',
    '---',
    '',
    '## ⚡ 执行规则（极速模式）',
    '',
    '1. **并行执行**：步骤 1-3 可同步进行',
    '2. **智能加载**：已自动加载匹配度最高的 Skills',
    '3. **精简输出**：只输出关键决策和代码',
    '4. **一键完成**：所有步骤同时推进',
    '',
    '---',
    '',
    '## 🚀 极速执行（智能匹配模式）',
    '',
    '### 步骤 1-3 并行执行（不等待）',
    '',
    '#### 1️⃣ PRD 生成（requirement-agent）',
    '',
    '```',
    '// 自动加载 Skills（匹配度排序）',
    formatSkills(skillsByAgent['requirement-agent'], 'requirement'),
    '```',
    '',
    '#### 2️⃣ 设计系统（design-agent）',
    '',
    '```',
    '// 自动加载 Skills（匹配度排序）',
    formatSkills(skillsByAgent['design-agent'], 'design'),
    '```',
    '',
    '#### 3️⃣ 前后端实现（frontend + backend）',
    '',
    '```',
    '// 前端 Skills',
    formatSkills(skillsByAgent['frontend-agent'], 'frontend'),
    '',
    '// 后端 Skills',
    formatSkills(skillsByAgent['backend-agent'], 'backend'),
    '```',
    '',
    '### 步骤 4：测试部署（qa-agent + devops-agent）',
    '',
    '```',
    '// 测试 Skills',
    formatSkills(skillsByAgent['qa-agent'], 'qa'),
    '',
    '// DevOps Skills',
    formatSkills(skillsByAgent['devops-agent'], 'devops'),
    '```',
    '',
    '---',
    '',
    '## 📦 产出清单',
    '',
    '```',
    'PROJECT/',
    generateOutputStructure(),
    '```',
    '',
    '---',
    '',
    '## ✅ 完成报告',
    '',
    '```markdown',
    '# ' + taskBackground,
    '> dev-workflow-v3.0 (Smart) | Agent 协同 | 极速模式',
    '',
    '## 产出',
    '| 阶段 | 产出 | Agent | Skills |',
    '|------|------|--------|--------|',
    `| PRD | PRD.md | requirement-agent | ${skillsByAgent['requirement-agent'].length} |`,
    `| 设计 | DESIGN.md | design-agent | ${skillsByAgent['design-agent'].length} |`,
    `| 前端 | src/frontend/ | frontend-agent | ${skillsByAgent['frontend-agent'].length} |`,
    `| 后端 | src/backend/ | backend-agent | ${skillsByAgent['backend-agent'].length} |`,
    `| 测试 | tests/ | qa-agent | ${skillsByAgent['qa-agent'].length} |`,
    `| 部署 | .github/workflows/ | devops-agent | ${skillsByAgent['devops-agent'].length} |`,
    '',
    '## 性能统计',
    '| 指标 | 数值 |',
    '|------|------|',
    `| 智能匹配 | ${stats.matchTime}ms |`,
    `| 缓存命中 | ${stats.cacheHitRate} |`,
    '| 总 Skills | 2084 |',
    '',
    '## 统计',
    `- 匹配 Skills: ${matchedSkills.length}`,
    '- 步骤: 4 (并行)',
    '- 预计时间: 减少 60%',
    '```',
    '',
    '---',
    '',
    '*由 Skill Engine v3.0 驱动 | Agent × 2084 Skills*',
    '',
    '**🚀 极速完成！**',
  ].join('\n');
}

module.exports = { devWorkflow, smartDevWorkflow };

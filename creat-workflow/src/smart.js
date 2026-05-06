'use strict';

const pc = require('picocolors');
const clack = require('@clack/prompts');
const path = require('path');
const { SkillEngine } = require('./skill-engine');
const { copyToClipboard } = require('./clipboard');

/**
 * 智能工作流 - 自动匹配 Skills
 */
async function runSmartWorkflow(taskInput, options = {}) {
  const { topN = 10, mode = 'fast' } = options;
  
  console.log(pc.cyan(`
  ╔══════════════════════════════════════════════════╗
  ║     ⚡ Skill Engine v3.0 - 智能极速模式 ⚡       ║
  ╚══════════════════════════════════════════════════╝
  `));
  
  console.log(pc.dim(`  任务: ${taskInput}`));
  console.log(pc.dim(`  模式: ${mode === 'fast' ? '极速' : '标准'}`));
  console.log(pc.dim(`  Top N: ${topN}\n`));
  
  // 初始化引擎
  const spinner = clack.spinner();
  spinner.start('  🔍 初始化 Skill Engine...');
  
  const skillsDir = path.join(__dirname, '../skills');
  const engine = new SkillEngine();
  await engine.initialize(skillsDir);
  
  spinner.message('  ✅ Engine 初始化完成');
  
  // 智能匹配
  spinner.start('  🧠 智能匹配 Skills...');
  const matchedSkills = await engine.match(taskInput, {}, topN);
  spinner.message(`  ✅ 匹配到 ${matchedSkills.length} 个 Skills`);
  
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
  
  // 生成工作流
  spinner.start('  📝 生成工作流...');
  const workflow = generateSmartWorkflow(taskInput, matchedSkills, skillsByAgent, engine.getStats());
  spinner.message('  ✅ 工作流生成完成');
  spinner.stop('');
  
  // 显示统计
  console.log(pc.green('\n  📊 性能统计:'));
  const stats = engine.getStats();
  console.log(pc.dim(`     匹配时间: ${stats.matchTime}ms`));
  console.log(pc.dim(`     缓存命中: ${stats.cacheHitRate}`));
  console.log(pc.dim(`     Skills 总数: ${stats.totalSkills}`));
  
  // 显示匹配的 Skills
  console.log(pc.green('\n  🎯 匹配的 Skills:'));
  Object.entries(skillsByAgent).forEach(([agent, skills]) => {
    if (skills.length > 0) {
      console.log(pc.cyan(`     ${agent}:`) + skills.slice(0, 3).map(s => 
        pc.dim(` ${s.title || s.id}`)
      ).join(''));
    }
  });
  
  // 复制到剪贴板
  let copied = false;
  try {
    await copyToClipboard(workflow);
    copied = true;
  } catch {
    copied = false;
  }
  
  console.log('');
  if (copied) {
    console.log(pc.green(`  ✅ 工作流已复制到剪贴板！`));
    console.log(pc.dim('  💡 提示: 按 Ctrl+V 粘贴到 AI 编辑器'));
  } else {
    console.log(pc.yellow('  ⚠ 剪贴板复制失败，请手动复制以下内容:\n'));
    console.log(workflow);
  }
  
  console.log(pc.dim('\n  ─────────────────────────────────────'));
  console.log(pc.dim(`  由 Skill Engine v3.0 驱动 | ${stats.totalSkills} Skills`));
}

function generateSmartWorkflow(taskInput, matchedSkills, skillsByAgent, stats) {
  const formatSkills = (skills) => {
    if (skills.length === 0) return '';
    return skills.slice(0, 4).map(s => 
      `skill:load("${s.filename?.replace('.md', '') || s.id}") // ${(s.score * 100).toFixed(0)}%`
    ).join('\n');
  };

  return `# Auto-Pilot 工作流指令 v3.0 (智能增强版)

**任务背景**：${taskInput}
**Pipeline**：dev-workflow-v3 (Smart)
**执行模式**：Agent 协同 + 智能加载

---

## 🤖 Agent 协同矩阵（${stats.totalSkills} Skills 武装）

匹配到 **${matchedSkills.length}** 个相关 Skills（智能排序）

\`\`\`
┌─────────────────────────────────────────────────────────┐
│  requirement-agent  ──→  design-agent  ──→  dev-agent   │
│      ${skillsByAgent['requirement-agent'].length} Skills            ${skillsByAgent['design-agent'].length} Skills          ${skillsByAgent['frontend-agent'].length + skillsByAgent['backend-agent'].length} Skills │
│         ↓                      ↓                  ↓      │
│    PRD + 用户故事          设计系统          前端+后端    │
│                                                         │
│         qa-agent  ←─────────────────  devops-agent     │
│        ${skillsByAgent['qa-agent'].length} Skills                    ${skillsByAgent['devops-agent'].length} Skills       │
│              ↓                            ↓             │
│         测试验证                      部署上线           │
└─────────────────────────────────────────────────────────┘
\`\`\`

> 💡 **极速提示**：所有步骤并行执行，不等待确认

---

## ⚡ 执行规则（极速模式）

1. **并行执行**：步骤 1-3 可同步进行
2. **智能加载**：已自动加载匹配度最高的 Skills
3. **精简输出**：只输出关键决策和代码
4. **一键完成**：所有步骤同时推进

---

## 🚀 极速执行（智能匹配模式）

### 步骤 1-3 并行执行（不等待）

#### 1️⃣ PRD 生成（requirement-agent）

\`\`\`
// 自动加载 Skills（匹配度排序）
${formatSkills(skillsByAgent['requirement-agent'])}
\`\`\`

#### 2️⃣ 设计系统（design-agent）

\`\`\`
// 自动加载 Skills（匹配度排序）
${formatSkills(skillsByAgent['design-agent'])}
\`\`\`

#### 3️⃣ 前后端实现（frontend + backend）

\`\`\`
// 前端 Skills
${formatSkills(skillsByAgent['frontend-agent'])}

// 后端 Skills
${formatSkills(skillsByAgent['backend-agent'])}
\`\`\`

### 步骤 4：测试部署（qa-agent + devops-agent）

\`\`\`
// 测试 Skills
${formatSkills(skillsByAgent['qa-agent'])}

// DevOps Skills
${formatSkills(skillsByAgent['devops-agent'])}
\`\`\`

---

## 📦 产出清单

\`\`\`
PROJECT/
├── docs/
│   ├── PRD.md              # 产品需求文档
│   └── DESIGN.md           # 设计系统
├── src/
│   ├── frontend/          # 前端代码
│   └── backend/           # 后端代码
├── tests/
│   └── *.test.js         # 测试用例
└── .github/
    └── workflows/         # CI/CD
\`\`\`

---

## ✅ 完成报告

\`\`\`markdown
# ${taskInput}
> dev-workflow-v3.0 (Smart) | Agent 协同 | 极速模式

## 产出
| 阶段 | 产出 | Agent | Skills |
|------|------|--------|--------|
| PRD | PRD.md | requirement-agent | ${skillsByAgent['requirement-agent'].length} |
| 设计 | DESIGN.md | design-agent | ${skillsByAgent['design-agent'].length} |
| 前端 | src/frontend/ | frontend-agent | ${skillsByAgent['frontend-agent'].length} |
| 后端 | src/backend/ | backend-agent | ${skillsByAgent['backend-agent'].length} |
| 测试 | tests/ | qa-agent | ${skillsByAgent['qa-agent'].length} |
| 部署 | .github/workflows/ | devops-agent | ${skillsByAgent['devops-agent'].length} |

## 性能统计
| 指标 | 数值 |
|------|------|
| 智能匹配 | ${stats.matchTime}ms |
| 缓存命中 | ${stats.cacheHitRate} |
| 总 Skills | ${stats.totalSkills} |

## 统计
- 匹配 Skills: ${matchedSkills.length}
- 步骤: 4 (并行)
- 预计时间: 减少 60%
\`\`\`

---

*由 Skill Engine v3.0 驱动 | Agent × ${stats.totalSkills} Skills*

**🚀 极速完成！**
`;
}

module.exports = { runSmartWorkflow };

/**
 * Agent-Skill 自动同步脚本
 * 用途：扫描所有分类目录下的 Skills，自动同步到对应 Agent 的 skill.toml
 * 运行：node sync-agent-skills.js
 * 
 * 规则：
 * 1. 扫描 skills/<category>/ 下所有非 agent 目录
 * 2. 找到对应的 <category>-agent 或 *-agent
 * 3. 更新 skill.toml 的 [integrated_skills] 段
 * 4. 更新 [capabilities] 段
 * 5. 递增 version 号
 */

const fs = require('fs');
const path = require('path');

const SKILLS_ROOT = path.resolve(__dirname);

// 分类 -> Agent 名称映射
const CATEGORY_AGENT_MAP = {
  'ui-ux': 'ui-ux-agent',
  'frontend': 'frontend-agent',
  'backend': 'backend-agent',
  'architecture': 'architecture-agent',
  'devops': 'devops-agent',
  'ai-ml': 'ai-ml-agent',
  'testing': 'qa-agent',
  'marketing': 'marketing-agent',
  'productivity': 'productivity-agent',
  'ai-optimization': 'ai-optimization-agent',
  'project-manager': 'pm-agent',
  'product-management': 'product-agent',
};

function getCategories() {
  return fs.readdirSync(SKILLS_ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.startsWith('.') && d.name !== 'other')
    .map(d => d.name)
    .filter(name => CATEGORY_AGENT_MAP[name]);
}

function getSkillsInCategory(category) {
  const catPath = path.join(SKILLS_ROOT, category);
  return fs.readdirSync(catPath, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.includes('agent'))
    .map(d => d.name);
}

function getAgentPath(category) {
  const agentName = CATEGORY_AGENT_MAP[category];
  return path.join(SKILLS_ROOT, category, agentName);
}

function syncCategory(category) {
  const skills = getSkillsInCategory(category);
  const agentPath = getAgentPath(category);
  const agentName = CATEGORY_AGENT_MAP[category];
  
  if (!fs.existsSync(agentPath)) {
    console.log(`⚠️  ${category}: Agent ${agentName} 不存在，跳过`);
    return;
  }
  
  const tomlPath = path.join(agentPath, 'skill.toml');
  if (!fs.existsSync(tomlPath)) {
    console.log(`⚠️  ${category}: skill.toml 不存在，跳过`);
    return;
  }
  
  let toml = fs.readFileSync(tomlPath, 'utf-8');
  
  // 检查是否已包含所有 skills
  const existingIntegrated = [...toml.matchAll(/- name = "([^"]+)"/g)].map(m => m[1]);
  const missingSkills = skills.filter(s => !existingIntegrated.includes(s));
  const extraSkills = existingIntegrated.filter(s => !skills.includes(s));
  
  if (missingSkills.length === 0 && extraSkills.length === 0) {
    console.log(`✅ ${category}: 已完整集成 (${skills.length} Skills)`);
    return;
  }
  
  console.log(`🔄 ${category}: 发现 ${missingSkills.length} 个缺失, ${extraSkills.length} 个额外`);
  missingSkills.forEach(s => console.log(`   + ${s}`));
  extraSkills.forEach(s => console.log(`   ? ${s} (不在目录中但已集成)`));
  
  // 生成新的 integrated_skills 段
  let integratedSkillsLines = skills.map(s => 
    `- name = "${s}"\n  path = "d:/AIProject/skills/${category}/${s}"`
  ).join('\n');
  
  // 同时保留额外的（可能是跨分类引用）
  if (extraSkills.length > 0) {
    const extraLines = extraSkills.map(s => {
      const match = toml.match(new RegExp(`- name = "${s}"\\s*\\n\\s*path = "([^"]+)"`));
      return match ? `- name = "${s}"\n  path = "${match[1]}"` : null;
    }).filter(Boolean).join('\n');
    if (extraLines) {
      integratedSkillsLines += '\n' + extraLines;
    }
  }
  
  // 替换 [integrated_skills] 段
  const newIntegratedSkills = `[integrated_skills]\n${integratedSkillsLines}`;
  toml = toml.replace(
    /\[integrated_skills\][\s\S]*?(?=\n\[|\n*$)/,
    newIntegratedSkills
  );
  
  // 递增版本号
  toml = toml.replace(/version = "(\d+)\.(\d+)\.(\d+)"/, (match, major, minor, patch) => {
    return `version = "${major}.${parseInt(minor) + 1}.${patch}"`;
  });
  
  fs.writeFileSync(tomlPath, toml, 'utf-8');
  console.log(`✅ ${category}: 已更新 skill.toml (v${parseInt(toml.match(/version = "(\d+\.\d+\.\d+)"/)[1])})`);
}

// 主流程
console.log('🔍 Agent-Skill 同步扫描\n');
const categories = getCategories();
categories.forEach(syncCategory);
console.log('\n✨ 同步完成！');

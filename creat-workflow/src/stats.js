'use strict';

const pc = require('picocolors');
const path = require('path');
const fs = require('fs');

/**
 * Skills 统计模块
 */
async function displayStats() {
  console.log(pc.cyan(`
  ╔══════════════════════════════════════════════════╗
  ║        📊 Skill Engine v3.0 - 统计信息          ║
  ╚══════════════════════════════════════════════════╝
  `));
  
  const skillsDir = path.join(__dirname, '../skills');
  
  // 统计各类别
  const categories = ['requirement', 'design', 'frontend', 'backend', 'qa', 'devops', 'meta'];
  const stats = {};
  
  let total = 0;
  
  for (const category of categories) {
    const categoryPath = path.join(skillsDir, category);
    if (fs.existsSync(categoryPath)) {
      const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.md'));
      const count = files.length;
      stats[category] = count;
      total += count;
    }
  }
  
  // 绘制进度条
  const barWidth = 30;
  const maxCount = Math.max(...Object.values(stats));
  
  console.log(pc.white('\n  Skills 分布:\n'));
  
  const categoryIcons = {
    'meta': '🎯',
    'requirement': '📋',
    'design': '🎨',
    'frontend': '⚛️',
    'backend': '⚙️',
    'qa': '🧪',
    'devops': '🚀'
  };
  
  const categoryNames = {
    'meta': 'Meta 技能',
    'requirement': '需求分析',
    'design': '设计系统',
    'frontend': '前端开发',
    'backend': '后端开发',
    'qa': '测试验证',
    'devops': '部署运维'
  };
  
  Object.entries(stats).forEach(([category, count]) => {
    const percentage = (count / total * 100).toFixed(1);
    const barLength = Math.round((count / maxCount) * barWidth);
    const bar = '█'.repeat(barLength) + '░'.repeat(barWidth - barLength);
    
    console.log(`  ${categoryIcons[category]} ${pc.cyan(categoryNames[category].padEnd(10))} ${pc.green(bar)} ${pc.white(count.toString().padStart(4))} (${percentage}%)`);
  });
  
  console.log(pc.dim('  ' + '─'.repeat(55)));
  console.log(pc.green(`  📦 总计: ${total} Skills`));
  
  // 显示 Top Skills
  console.log(pc.white('\n  热门 Skills:\n'));
  
  const rootFiles = fs.readdirSync(skillsDir)
    .filter(f => f.endsWith('.md') && !f.startsWith('INDEX'))
    .slice(0, 10);
  
  rootFiles.forEach((file, i) => {
    const name = file.replace('.md', '').replace(/^\d+-/, '');
    console.log(pc.dim(`    ${String(i + 1).padStart(2)}. ${name}`));
  });
  
  console.log(pc.dim('\n  ─────────────────────────────────────'));
  console.log(pc.dim('  使用 "creat smart <任务>" 启动智能模式'));
}

module.exports = { displayStats };

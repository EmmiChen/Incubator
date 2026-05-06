/**
 * Dev Workflow v3 - 极速工作流入口
 * 并行执行所有步骤，Agent 协同作战
 */

const { DevWorkflowV3 } = require('./workflow-v3');
const path = require('path');

async function runExpressWorkflow(userInput) {
  const skillsDir = path.join(__dirname, '../../skills');
  
  console.log('🚀 启动极速开发模式...\n');
  
  const workflow = new DevWorkflowV3(skillsDir);
  await workflow.initialize();
  
  // 分析并加载 Skills
  console.log('📊 分析需求并加载相关 Skills...');
  const skillsData = await workflow.analyzeAndLoadSkills(userInput);
  
  // 生成工作流
  const workflowContent = workflow.generateExpressWorkflow(userInput, skillsData);
  
  // 输出统计
  console.log('\n📈 性能统计:');
  console.log(workflow.skillEngine.getStats());
  
  return workflowContent;
}

// CLI 入口
if (require.main === module) {
  const userInput = process.argv.slice(2).join(' ') || '实现一个用户管理系统';
  
  runExpressWorkflow(userInput)
    .then(content => {
      console.log('\n' + content);
    })
    .catch(err => {
      console.error('Error:', err);
    });
}

module.exports = { runExpressWorkflow };

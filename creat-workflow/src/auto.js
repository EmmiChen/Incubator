'use strict';

const pc = require('picocolors');
const clack = require('@clack/prompts');
const { PIPELINES, getPipelineById, getPipelineByIndex } = require('./pipelines');
const { generateWorkflow } = require('./workflows');
const { copyToClipboard } = require('./clipboard');

const LOGO = `
  ${pc.bgCyan(pc.black(' creat auto '))}  ${pc.gray('AI Workflow Generator')}
  ${pc.gray('─'.repeat(50))}`;

function buildPipelineOptions() {
  return PIPELINES.map((p, i) => ({
    value: String(i + 1),
    label: `${p.emoji} ${p.name}`,
    hint: `${pc.gray(p.tagline)}  ${pc.dim(`(${p.steps}步)`)}`,
  }));
}

function buildPipelineDetail() {
  const lines = [
    '',
    pc.gray('─'.repeat(52)),
    '  序号  工作流名称              Pipeline ID',
    pc.gray('─'.repeat(52)),
  ];

  PIPELINES.forEach((p, i) => {
    const num = pc.cyan(String(i + 1).padStart(2, ' '));
    const name = p.name.padEnd(16, ' ');
    lines.push(`  ${num}   ${p.emoji} ${pc.white(name)} ${pc.dim(p.id)}`);
    lines.push(`       ${pc.gray(p.tagline)}`);
    lines.push(`       ${pc.dim(p.description)}`);
    lines.push(pc.gray('─'.repeat(52)));
  });

  lines.push('');
  lines.push(`  ${pc.green('请输入选项编号')} (1-${PIPELINES.length}) 或直接输入 Pipeline ID`);
  return lines.join('\n');
}

async function runAuto() {
  console.log(LOGO);

  // Step 1: 输入任务背景
  const taskBackground = await clack.text({
    message: '  请输入任务背景',
    placeholder: '  例如：实现用户登录功能，支持手机号和邮箱登录',
    validate: (value) => {
      if (!value || value.trim().length === 0) return '请输入任务背景';
      if (value.trim().length < 2) return '任务背景至少需要2个字符';
    },
  });

  if (clack.isCancel(taskBackground)) {
    clack.cancel('已取消');
    return;
  }

  const bg = taskBackground.trim();

  // 显示 Pipeline 选择列表
  console.log(buildPipelineDetail());

  // Step 2: 选择工作流
  const choice = await clack.text({
    message: '  请选择工作流',
    placeholder: '  输入编号 (1-5) 或 Pipeline ID',
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return '请输入选项';

      const num = parseInt(trimmed, 10);
      if (!isNaN(num) && num >= 1 && num <= PIPELINES.length) return null;

      const pipeline = getPipelineById(trimmed);
      if (!pipeline) return `请输入 1-${PIPELINES.length} 的编号，或有效的 Pipeline ID`;

      return null;
    },
  });

  if (clack.isCancel(choice)) {
    clack.cancel('已取消');
    return;
  }

  const trimmed = choice.trim();
  const num = parseInt(trimmed, 10);
  const pipeline = !isNaN(num) && num >= 1 && num <= PIPELINES.length
    ? PIPELINES[num - 1]
    : getPipelineById(trimmed);

  if (!pipeline) {
    clack.cancel(`未找到工作流：${trimmed}`);
    return;
  }

  console.log(`\n  ${pc.green('✓')} 已选择：${pipeline.emoji} ${pipeline.name} (${pipeline.id})`);

  // Step 2.5: 如果需要，输入目标项目（仅产品分析工作流）
  let targetProject = '';
  if (pipeline.hasTargetProject) {
    const projectInput = await clack.text({
      message: '  请输入目标项目名称（用于生成分析报告目录）',
      placeholder: '  例如：skills-manager, taobao-ecommerce',
    });

    if (clack.isCancel(projectInput)) {
      clack.cancel('已取消');
      return;
    }

    targetProject = projectInput.trim();
    console.log(`  ${pc.gray('  目标项目：')} ${pc.cyan(targetProject)}`);
  }

  // Step 3: 生成 & 复制
  const spinner = clack.spinner();
  spinner.start('  正在生成工作流指令...');

  const workflowPrompt = await generateWorkflow(pipeline.id, bg, targetProject);

  await new Promise((r) => setTimeout(r, 500));

  let copied = false;
  try {
    await copyToClipboard(workflowPrompt);
    copied = true;
  } catch {
    copied = false;
  }

  spinner.stop('');

  // Step 4: 输出结果
  const outputDir = pipeline.id === 'ui-redesign-workflow' ? 'UI-REDESIGN' : 'PRODUCT-ANALYSIS';
  console.log('');
  if (copied) {
    console.log(
      `  ${pc.green('✅ super')}  ${pc.bold(pc.cyan(`已生成：${pipeline.name}（${pipeline.steps}步）`))}  ${pc.green('已复制到剪贴板！')}`
    );
    console.log(`  ${pc.gray('💡 提示：按 Ctrl+V 粘贴到 AI 编辑器')}`);
    if (pipeline.hasTargetProject && targetProject) {
      console.log(`  ${pc.gray('💡 分析结果将保存在：')} ${pc.cyan(`${targetProject}/${outputDir}/YYYY-MM-DD/`)}`);
    }
  } else {
    console.log(`  ${pc.yellow('⚠ 剪贴板复制失败，请手动复制以下内容：')}`);
    console.log(pc.dim('─'.repeat(52)));
    console.log(workflowPrompt);
    console.log(pc.dim('─'.repeat(52)));
  }
  console.log('');
}

module.exports = { runAuto };

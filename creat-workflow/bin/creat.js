#!/usr/bin/env node

'use strict';

const { Command } = require('commander');
const pc = require('picocolors');
const { runAuto } = require('../src/auto');
const { runSmartWorkflow } = require('../src/smart');

const program = new Command();

program
  .name('creat')
  .description('🎯 AI Workflow Generator - 一键生成 AI 编辑器工作流指令')
  .version('3.0.0');

program
  .command('auto')
  .description('🎨 交互式生成工作流指令')
  .action(async () => {
    try {
      await runAuto();
    } catch (err) {
      console.error(pc.red('\n✖ 发生错误：'), err.message);
      process.exit(1);
    }
  });

program
  .command('smart [task...]')
  .description('⚡ 智能极速模式（自动匹配 Skills）')
  .option('-t, --top <n>', '匹配 Top N Skills', '10')
  .option('-m, --mode <mode>', '模式: fast|standard', 'fast')
  .action(async (task, options) => {
    try {
      const taskInput = task.join(' ') || '默认开发任务';
      await runSmartWorkflow(taskInput, {
        topN: parseInt(options.top),
        mode: options.mode
      });
    } catch (err) {
      console.error(pc.red('\n✖ 发生错误：'), err.message);
      process.exit(1);
    }
  });

program
  .command('stats')
  .description('📊 查看 Skills 统计信息')
  .action(async () => {
    const { displayStats } = require('../src/stats');
    await displayStats();
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}

#!/usr/bin/env node

'use strict';

const { Command } = require('commander');
const pc = require('picocolors');
const { runAuto } = require('../src/auto');

const program = new Command();

program
  .name('creat')
  .description('AI Workflow Generator - 一键生成 AI 编辑器工作流指令')
  .version('1.0.0');

program
  .command('auto')
  .description('交互式生成工作流指令，复制到剪贴板')
  .action(async () => {
    try {
      await runAuto();
    } catch (err) {
      console.error(pc.red('\n✖ 发生错误：'), err.message);
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}

'use strict';

const { devWorkflow } = require('./dev');
const { bugfixWorkflow } = require('./bugfix');
const { productAnalysisWorkflow } = require('./product-analysis');
const { uiRedesignWorkflow } = require('./ui-redesign');
const { pmAgentWorkflow, fastDevWorkflow } = require('./pm-agent');

/**
 * 工作流生成器索引 v3.0
 * 
 * Pipeline 选项：
 * - pm-agent-workflow: PM-Agent 全链路（最全面）
 * - fast-dev: 极速开发
 * - bugfix-workflow: 功能点实现和问题修复
 * - product-analysis-workflow: 产品分析
 * - ui-redesign-workflow: UI改版
 */

const GENERATORS = {
  'dev-workflow': pmAgentWorkflow,         // 新需求导入 → PM-Agent 全链路
  'dev-workflow-v3': fastDevWorkflow,     // 极速导入 → 极速开发
  'bugfix-workflow': bugfixWorkflow,
  'product-analysis-workflow': productAnalysisWorkflow,
  'ui-redesign-workflow': uiRedesignWorkflow,
};

/**
 * 生成工作流内容
 * @param {string} pipelineId - Pipeline ID
 * @param {string} taskBackground - 任务背景
 * @param {string} targetProject - 目标项目（可选）
 * @returns {Promise<string>} 工作流内容
 */
async function generateWorkflow(pipelineId, taskBackground, targetProject) {
  const generator = GENERATORS[pipelineId];
  if (!generator) throw new Error(`Unknown pipeline: ${pipelineId}`);
  
  // 需要目标项目参数的工作流
  if (pipelineId === 'product-analysis-workflow' || pipelineId === 'ui-redesign-workflow') {
    return await generator(taskBackground, targetProject);
  }
  
  // 调用生成器并等待结果（支持 async 函数）
  const result = generator(taskBackground);
  return result instanceof Promise ? await result : result;
}

module.exports = { generateWorkflow };

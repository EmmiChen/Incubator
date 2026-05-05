'use strict';

const { devWorkflow } = require('./dev');
const { bugfixWorkflow } = require('./bugfix');
const { productAnalysisWorkflow } = require('./product-analysis');
const { uiRedesignWorkflow } = require('./ui-redesign');

const GENERATORS = {
  'dev-workflow': devWorkflow,
  'bugfix-workflow': bugfixWorkflow,
  'product-analysis-workflow': productAnalysisWorkflow,
  'ui-redesign-workflow': uiRedesignWorkflow,
};

function generateWorkflow(pipelineId, taskBackground, targetProject) {
  const generator = GENERATORS[pipelineId];
  if (!generator) throw new Error(`Unknown pipeline: ${pipelineId}`);
  
  // 需要目标项目参数的工作流
  if (pipelineId === 'product-analysis-workflow' || pipelineId === 'ui-redesign-workflow') {
    return generator(taskBackground, targetProject);
  }
  
  return generator(taskBackground);
}

module.exports = { generateWorkflow };

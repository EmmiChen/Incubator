'use strict';

const PIPELINES = [
  {
    id: 'dev-workflow',
    name: '新需求导入',
    steps: 4,
    emoji: '✨',
    tagline: '需求理解 → 任务拆解 → 方案设计 → 执行实现',
    description: '新功能/需求开发，4步标准开发流程',
  },
  {
    id: 'bugfix-workflow',
    name: '功能点实现和问题修复',
    steps: 4,
    emoji: '🔧',
    tagline: '需求分析 → 方案设计 → 开发实现 → 测试验证',
    description: '功能点实现与Bug修复，4步规范化开发流程',
  },
  {
    id: 'product-analysis-workflow',
    name: '产品分析',
    steps: 5,
    emoji: '📊',
    tagline: '市场洞察 → 产品定位 → 项目规划 → UI评估 → 综合输出',
    description: '多Agent协作分析，5步完整产品规划流程',
    hasTargetProject: true,
  },
  {
    id: 'ui-redesign-workflow',
    name: 'UI改版 v2.0',
    steps: 6,
    emoji: '🚀',
    tagline: '竞品分析 → UI思维图 → 设计系统 → 精美改版',
    description: '多Agent协作UI改版，6步完整精美界面重设计',
    hasTargetProject: true,
  },
];

function getPipelineById(id) {
  return PIPELINES.find((p) => p.id === id);
}

function getPipelineByIndex(index) {
  return PIPELINES[index - 1] || null;
}

module.exports = { PIPELINES, getPipelineById, getPipelineByIndex };

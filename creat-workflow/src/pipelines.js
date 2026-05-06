'use strict';

/**
 * Pipeline 配置 v3.0
 * 
 * 工作流选项：
 * 1. 新需求导入 → PM-Agent 全链路（最全面）
 * 2. 极速导入 → 极速开发
 * 3. 功能点实现和问题修复
 * 4. 产品分析
 * 5. UI改版
 */

const PIPELINES = [
  {
    id: 'dev-workflow',
    name: '✨ 新需求导入',
    steps: 8,
    emoji: '✨',
    tagline: '需求 → 市场 → PRD → 选型 → 设计 → 拆解 → 实现 → 部署',
    description: 'PM-Agent 全链路，8步完整产品开发流程',
    mode: 'standard',
  },
  {
    id: 'dev-workflow-v3',
    name: '⚡ 极速导入',
    steps: 1,
    emoji: '⚡',
    tagline: '并行执行 · Agent协同 · 极速完成',
    description: '极速模式：步骤并行执行，Agent 协同作战',
    mode: 'fast',
  },
  {
    id: 'bugfix-workflow',
    name: '🔧 功能点实现和问题修复',
    steps: 4,
    emoji: '🔧',
    tagline: '需求分析 → 方案设计 → 开发实现 → 测试验证',
    description: '功能点实现与Bug修复，4步规范化开发流程',
  },
  {
    id: 'product-analysis-workflow',
    name: '📊 产品分析',
    steps: 5,
    emoji: '📊',
    tagline: '市场洞察 → 产品定位 → 项目规划 → UI评估 → 综合输出',
    description: '多Agent协作分析，5步完整产品规划流程',
    hasTargetProject: true,
  },
  {
    id: 'ui-redesign-workflow',
    name: '🚀 UI改版',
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
